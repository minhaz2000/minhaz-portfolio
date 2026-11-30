import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { galleryPhotos } from "@/data/content";
import { resolvePhotos } from "@/lib/gallery";
import { Section } from "@/components/ui/Section";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

/** Home-page teaser: up to 6 featured photos and a link to /gallery. Hidden when there are none. */
export async function GalleryTeaser() {
  const photos = (await resolvePhotos(galleryPhotos.filter((p) => p.featured))).slice(0, 6);
  if (photos.length === 0) return null;

  return (
    <Section id="gallery">
      <GalleryGrid photos={photos} />
      <Link
        href="/gallery"
        className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-300 hover:text-accent"
      >
        View full gallery
        <ArrowRight className="size-3.5" aria-hidden="true" />
      </Link>
    </Section>
  );
}
