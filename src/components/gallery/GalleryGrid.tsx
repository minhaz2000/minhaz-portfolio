"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryEvents } from "@/data/content";
import type { ResolvedPhoto } from "@/lib/gallery";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";

/**
 * Masonry photo grid (CSS columns) with an optional event filter and a lightbox.
 * Images are lazy-loaded by next/image and reserve their real size (no layout shift).
 */
export function GalleryGrid({ photos, filterable = false }: { photos: ResolvedPhoto[]; filterable?: boolean }) {
  const [event, setEvent] = useState<string>("all");
  const [open, setOpen] = useState<number | null>(null);
  const visible = event === "all" ? photos : photos.filter((p) => p.event === event);
  const events = galleryEvents.filter((ev) => photos.some((p) => p.event === ev.slug));

  return (
    <>
      {/* the filter appears once there is more than one event */}
      {filterable && events.length > 1 && (
        <div role="group" aria-label="Filter photos by event" className="mb-10 flex flex-wrap gap-x-1 border-b border-line">
          {[{ slug: "all", name: "All events" }, ...events].map((ev) => (
            <button
              key={ev.slug}
              type="button"
              aria-pressed={event === ev.slug}
              onClick={() => {
                setEvent(ev.slug);
                setOpen(null);
              }}
              className={cn(
                "-mb-px border-b px-3 py-2.5 text-sm transition-colors",
                event === ev.slug ? "border-accent text-white" : "border-transparent text-slate-400 hover:text-white",
              )}
            >
              {ev.name}
            </button>
          ))}
        </div>
      )}

      <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {visible.map((photo, i) => (
          <li key={photo.src} className="mb-5 break-inside-avoid">
            <figure>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${photo.caption}`}
                className="group block w-full overflow-hidden border border-line"
              >
                {photo.size ? (
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.size.width}
                    height={photo.size.height}
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="h-auto w-full transition duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                ) : (
                  // development-only placeholder (missing files are hidden in production)
                  <div className="grid aspect-[4/3] place-items-center bg-navy-900 p-4 text-center font-mono text-[11px] text-slate-400">
                    <span>
                      Add photo:
                      <br />
                      public{photo.src}
                    </span>
                  </div>
                )}
              </button>
              <figcaption className="mt-2 flex items-baseline justify-between gap-3">
                <span className="text-sm text-slate-300">{photo.caption}</span>
                <span className="shrink-0 font-mono text-[11px] text-slate-400">
                  Fig. {String(i + 1).padStart(2, "0")}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {open !== null && <Lightbox photos={visible} index={open} onClose={() => setOpen(null)} onMove={setOpen} />}
    </>
  );
}
