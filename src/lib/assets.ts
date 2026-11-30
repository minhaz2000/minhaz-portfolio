import { existsSync, readFileSync } from "node:fs";
import { cacheLife } from "next/cache";
import path from "node:path";

/*
 * Server-only helpers for files referenced from content.ts.
 * Pages are prerendered at build time, so these run during `next build`.
 */

const publicPath = (src: string) => path.join(process.cwd(), "public", src);

/** True if a file like "/images/profile.jpg" exists in /public. */
export function publicFileExists(src: string): boolean {
  if (!src.startsWith("/")) return false;
  return existsSync(publicPath(src));
}

/**
 * Reads width/height from a JPEG, PNG or WebP header in /public (no dependency).
 * Used so gallery images can reserve their space (no layout shift).
 * Returns null if the file is missing or the format is unknown.
 */
export async function imageSize(src: string): Promise<{ width: number; height: number } | null> {
  // Cached: the file is read once at build time. (Cache Components does not allow
  // uncached synchronous file reads while a page is being prerendered.)
  "use cache";
  cacheLife("max");
  if (!publicFileExists(src)) return null;
  const buf = readFileSync(publicPath(src));

  // PNG: width/height in the IHDR chunk
  if (buf.length > 24 && buf.toString("ascii", 1, 4) === "PNG") {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }

  // WebP (VP8 / VP8L / VP8X)
  if (buf.length > 30 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const bits = buf.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") return { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
  }

  // JPEG: walk the segments until a Start-Of-Frame marker
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) return null;
      const marker = buf[offset + 1];
      const length = buf.readUInt16BE(offset + 2);
      const isSOF = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
      if (isSOF) return { width: buf.readUInt16BE(offset + 7), height: buf.readUInt16BE(offset + 5) };
      offset += 2 + length;
    }
  }
  return null;
}
