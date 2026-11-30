import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Server-only helper: true if a file referenced from content.ts
 * (e.g. "/images/profile.jpg") exists in /public.
 * Lets components show placeholders until you add the real file.
 * Pages are prerendered at build time, so this runs during `next build`.
 */
export function publicFileExists(src: string): boolean {
  if (!src.startsWith("/")) return false;
  return existsSync(path.join(process.cwd(), "public", src));
}
