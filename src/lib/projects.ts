import { projects } from "@/data/content";
import { publicFileExists } from "./assets";

/** "P-01" style index, based on the order in content.ts. */
export function projectNumber(slug: string): string {
  return `P-${String(projects.findIndex((p) => p.slug === slug) + 1).padStart(2, "0")}`;
}

/** Which project covers exist in /public (server-only; computed at build time). */
export function coverAvailability(): Record<string, boolean> {
  return Object.fromEntries(projects.map((p) => [p.slug, publicFileExists(p.cover)]));
}
