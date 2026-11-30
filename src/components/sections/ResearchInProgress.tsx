import { researchInProgress } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

/** Ongoing work: dashed "lab notebook" entries to signal work-in-progress. */
export function ResearchInProgress() {
  return (
    <Section id="research-in-progress">
      <ul className="grid gap-4 sm:grid-cols-2">
        {researchInProgress.map((item, i) => (
          <li key={item.title}>
            <Reveal delay={(i % 2) * 0.06} className="h-full">
              <div className="flex h-full flex-col justify-between gap-6 border border-dashed border-line p-6 transition-colors hover:border-accent/50">
                <p className="font-serif text-lg leading-snug text-slate-100">{item.title}</p>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent">
                  <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                  In progress
                </span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
