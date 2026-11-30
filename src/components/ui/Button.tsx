import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary";

const styles: Record<Variant, string> = {
  primary:
    "bg-accent text-navy-950 hover:bg-accent-strong",
  secondary:
    "border border-line bg-navy-900/60 text-slate-100 hover:border-accent/60 hover:text-accent",
};

/** Link styled as a button. */
export function ButtonLink({
  variant = "primary",
  className,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <a
      className={cn(
        "inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium transition-colors",
        styles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
