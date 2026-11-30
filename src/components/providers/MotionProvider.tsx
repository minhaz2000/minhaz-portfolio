"use client";

import { LazyMotion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Framer Motion setup:
 * - LazyMotion loads the animation features (domAnimation) asynchronously,
 *   after the page has started; components use `m.*` instead of `motion.*`
 *   (enforced by `strict`). Content is visible either way.
 * - reducedMotion="user" makes every animation respect prefers-reduced-motion.
 */
const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
