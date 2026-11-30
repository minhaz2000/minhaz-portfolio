import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  /** teal tag, like the ones on the LinkedIn banner */
  accent: "border-accent/30 bg-accent/5 text-accent",
  /** quieter outline tag for long lists (skills) */
  neutral: "border-line text-slate-300",
};

/** Small monospace tag "pill". */
export function Pill({
  children,
  variant = "accent",
  className,
}: {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
