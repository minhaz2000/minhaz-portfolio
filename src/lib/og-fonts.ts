import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Newsreader TTFs for generated images (next/og needs TTF/OTF, not woff2).
 * Read synchronously so the images can be prerendered at build time.
 */
export function loadOgFonts() {
  const dir = path.join(process.cwd(), "src/assets/fonts");
  return [
    { name: "Newsreader", data: readFileSync(path.join(dir, "Newsreader-Regular.ttf")), style: "normal" as const, weight: 400 as const },
    { name: "Newsreader", data: readFileSync(path.join(dir, "Newsreader-Italic.ttf")), style: "italic" as const, weight: 400 as const },
  ];
}
