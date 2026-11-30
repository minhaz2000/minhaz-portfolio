"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ResolvedPhoto } from "@/lib/gallery";
import { galleryEvents } from "@/data/content";

/**
 * Full-screen photo viewer.
 * Keyboard: ← / → to move, Esc to close, Tab stays inside the dialog.
 * Touch: swipe left/right. Focus returns to the opening thumbnail on close.
 */
export function Lightbox({
  photos,
  index,
  onClose,
  onMove,
}: {
  photos: ResolvedPhoto[];
  index: number;
  onClose: () => void;
  onMove: (next: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const photo = photos[index];
  const count = photos.length;
  const go = (delta: number) => onMove((index + delta + count) % count);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // no background scrolling
    return () => {
      document.body.style.overflow = prevOverflow;
      opener?.focus();
    };
  }, []);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "Tab") {
      // simple focus trap: cycle between the dialog's buttons
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>("button");
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  const eventName = galleryEvents.find((ev) => ev.slug === photo.event)?.name;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${count}: ${photo.caption}`}
      onKeyDown={onKeyDown}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
      className="fixed inset-0 z-[90] flex flex-col bg-navy-950/95 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between px-5 py-4 font-mono text-xs text-slate-400">
        <span>
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="grid size-10 place-items-center rounded-md text-slate-200 hover:bg-navy-800"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      {/* clicking the empty backdrop closes the viewer */}
      <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div className="pointer-events-none absolute inset-4 sm:inset-x-20">
          {photo.size ? (
            <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain" />
          ) : (
            <div className="grid size-full place-items-center border border-dashed border-line font-mono text-xs text-slate-500">
              Photo not added yet: public{photo.src}
            </div>
          )}
        </div>
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-md text-slate-200 hover:bg-navy-800 sm:left-5"
            >
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-md text-slate-200 hover:bg-navy-800 sm:right-5"
            >
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <p className="px-5 py-5 text-center">
        <span className="font-serif text-lg text-white">{photo.caption}</span>
        {eventName && (
          <span className="mt-1 block font-mono text-[11px] uppercase tracking-wider text-slate-400">{eventName}</span>
        )}
      </p>
    </div>
  );
}
