import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small monospace tag "pill", like the ones on the LinkedIn banner. */
export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-accent/30 bg-accent/5 px-3 py-1 font-mono text-xs text-accent",
        className,
      )}
    >
      {children}
    </span>
  );
}
