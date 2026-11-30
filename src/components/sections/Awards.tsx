import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { awards, projects } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

/** Vertical timeline, newest first (order from content.ts). */
export function Awards() {
  return (
    <Section id="awards">
      <ol className="relative">
        {awards.map((a, i) => {
          const project = a.project ? projects.find((p) => p.slug === a.project) : undefined;
          const last = i === awards.length - 1;
          return (
            <li key={`${a.event}-${a.date}`} className="grid grid-cols-[1.25rem_1fr] gap-x-5 md:grid-cols-[8rem_1.25rem_1fr] md:gap-x-8">
              {/* date (desktop: left margin) */}
              <p className="hidden pt-0.5 text-right font-mono text-xs text-slate-400 md:block">{a.date}</p>

              {/* rail + node */}
              <div className="relative flex justify-center" aria-hidden="true">
                {!last && <span className="absolute top-3 bottom-0 w-px bg-line" />}
                <span className="relative mt-1.5 size-2.5 rounded-full border border-accent bg-navy-950" />
              </div>

              <Reveal className={last ? "pb-0" : "pb-12"}>
                <p className="font-mono text-xs text-slate-400 md:hidden">{a.date}</p>
                <h3 className="mt-1 font-serif text-2xl text-white md:mt-0">{a.result}</h3>
                <p className="mt-1 text-slate-300">{a.event}</p>
                {a.detail && <p className="mt-1 text-sm text-slate-400">{a.detail}</p>}
                {a.note && (
                  <p className="mt-3 inline-block border-l border-accent pl-3 font-mono text-[11px] uppercase tracking-wider text-accent">
                    {a.note}
                  </p>
                )}
                {project && (
                  <p className="mt-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-sm text-slate-400 underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
                    >
                      View project: {project.title}
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </p>
                )}
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
