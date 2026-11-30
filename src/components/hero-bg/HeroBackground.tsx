"use client";

import { useRef } from "react";
import { useCanvasScene } from "./useCanvasScene";
import { createMriScene } from "./mriScene";

/**
 * Decorative hero background (aria-hidden): an animated brain-MRI slice.
 * A flat navy wash behind the text column keeps the text readable.
 */
export function HeroBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useCanvasScene(ref, createMriScene);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <canvas ref={ref} className="size-full" />
      {/* readability wash behind the text column (desktop) and at the bottom */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-navy-950)_0%,rgb(11_20_38/0.75)_40%,transparent_70%)] max-md:bg-[linear-gradient(180deg,transparent_0%,rgb(11_20_38/0.55)_35%,rgb(11_20_38/0.55)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-navy-950" />
    </div>
  );
}
