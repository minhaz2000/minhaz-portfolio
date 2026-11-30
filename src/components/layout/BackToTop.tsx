"use client";

import { ArrowUp } from "lucide-react";

/** Scrolls to the top and moves keyboard focus to the page start. */
export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.getElementById("top")?.focus({ preventScroll: true });
      }}
      className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm text-slate-300 transition-colors hover:border-accent/60 hover:text-accent"
    >
      <ArrowUp className="size-4" aria-hidden="true" />
      Back to top
    </button>
  );
}
