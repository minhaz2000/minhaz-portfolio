"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useCanvasScene } from "./useCanvasScene";
import { createMriScene } from "./mriScene";
import { cn } from "@/lib/utils";

/**
 * Site-wide decorative background (aria-hidden): the animated brain-MRI slice,
 * fixed behind all content so the page scrolls over it.
 *
 * Readability:
 * - a flat navy wash behind the text column (left on desktop, full width on phones)
 * - once the hero (#hero) is mostly scrolled past, a navy overlay fades in,
 *   so lower sections see only a calm, faint backdrop. Pages without a hero
 *   (projects, gallery, 404) use the faint version from the start.
 *
 * Sized to the *large* viewport height (lvh) so mobile browser bars showing/hiding
 * don't resize the canvas while scrolling.
 */
export function SiteBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();
  // only the home page has a hero; other pages always use the faint backdrop
  const isHome = pathname === "/";
  const [heroPassed, setHeroPassed] = useState(false);
  const dimmed = !isHome || heroPassed;
  useCanvasScene(ref, createMriScene);

  useEffect(() => {
    const hero = isHome ? document.getElementById("hero") : null;
    if (!hero) return;
    // dim when less than ~35% of the hero is still on screen
    const observer = new IntersectionObserver(
      ([entry]) => setHeroPassed(entry.intersectionRatio < 0.35),
      { threshold: [0, 0.35, 1] },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh overflow-hidden">
      <canvas ref={ref} className="size-full" />
      {/* readability wash behind the text column */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-navy-950)_0%,rgb(11_20_38/0.75)_40%,transparent_70%)] max-md:bg-[linear-gradient(180deg,transparent_0%,rgb(11_20_38/0.55)_35%,rgb(11_20_38/0.55)_100%)]" />
      {/* calm backdrop below the hero */}
      <div
        className={cn(
          "absolute inset-0 bg-navy-950 transition-opacity duration-700 motion-reduce:transition-none",
          dimmed ? "opacity-[0.78]" : "opacity-0",
        )}
      />
    </div>
  );
}
