import type { ReactNode } from "react";
import { sections, type SectionId } from "@/data/content";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const order = Object.keys(sections) as SectionId[];

/**
 * Standard home-page section.
 * Header: "01 / About" index line with a hairline rule, then a serif heading.
 * Label, title and number all come from `sections` in content.ts.
 */
export function Section({
  id,
  children,
  className,
}: {
  id: SectionId;
  children: ReactNode;
  className?: string;
}) {
  const meta = sections[id];
  const number = String(order.indexOf(id) + 1).padStart(2, "0");

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("py-20 sm:py-28", className)}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-xs tracking-wider text-slate-400">
            <span className="text-accent">{number}</span>
            <span aria-hidden="true">/</span>
            <span className="uppercase">{meta.label}</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </div>
          <h2
            id={`${id}-title`}
            className="mt-6 font-serif text-4xl font-normal tracking-tight text-white sm:text-5xl"
          >
            {meta.title}
          </h2>
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
