import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { identity, sections } from "@/data/content";
import { resolvePhotos } from "@/lib/gallery";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Photos from hackathons, events and research life of ${identity.name}.`,
  alternates: { canonical: "/gallery" },
  openGraph: { url: "/gallery" },
};

export default async function GalleryPage() {
  const photos = await resolvePhotos();

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400 hover:text-accent"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Home
      </Link>

      <p className="mt-10 flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-slate-400">
        <span className="text-accent">{sections.gallery.label}</span>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </p>
      <h1 className="mt-6 font-serif text-4xl tracking-tight text-white sm:text-6xl">{sections.gallery.title}</h1>

      <div className="mt-12">
        {photos.length > 0 ? (
          <GalleryGrid photos={photos} filterable />
        ) : (
          <p className="text-slate-400">Photos will be added soon.</p>
        )}
      </div>
    </div>
  );
}
