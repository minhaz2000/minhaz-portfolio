"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Fades + slides its children in when scrolled into view (once).
 * Reduced motion is handled globally by <MotionConfig reducedMotion="user">,
 * which turns the slide off and keeps only the opacity fade.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
