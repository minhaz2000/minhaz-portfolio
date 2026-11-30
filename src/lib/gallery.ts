import { galleryPhotos } from "@/data/content";
import type { GalleryPhoto } from "@/data/types";
import { imageSize } from "./assets";

/** A gallery photo plus its real size (null when the file is not added yet). */
export type ResolvedPhoto = GalleryPhoto & { size: { width: number; height: number } | null };

/**
 * Photos to show. In production, photos whose file is missing are left out,
 * so the live site never shows empty frames. In development they appear as
 * placeholders, so you can see where each photo will go.
 */
export async function resolvePhotos(photos: GalleryPhoto[] = galleryPhotos): Promise<ResolvedPhoto[]> {
  const resolved = await Promise.all(photos.map(async (p) => ({ ...p, size: await imageSize(p.src) })));
  return process.env.NODE_ENV === "production" ? resolved.filter((p) => p.size) : resolved;
}
