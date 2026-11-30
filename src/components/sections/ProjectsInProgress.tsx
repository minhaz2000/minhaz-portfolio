import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/content";
import { projectNumber } from "@/lib/projects";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Pill } from "@/components/ui/Pill";
import { ProjectLinks } from "@/components/ui/ProjectLinks";

/**
 * Projects marked `inProgress: true` in content.ts.
 * Dashed "work in progress" cards (same style as Research in progress);
 * each links to its /projects/[slug] page.
 */
export function ProjectsInProgress() {
  const items = projects.filter((p) => p.inProgress);
  if (items.length === 0) return null;

  return (
    <Section id="projects-in-progress">
      <ul className="grid gap-4 md:grid-cols-2">
        {items.map((p, i) => (
          <li key={p.slug}>
            <Reveal delay={(i % 2) * 0.06} className="h-full">
              <article className="group relative flex h-full flex-col border border-dashed border-line p-6 transition-colors hover:border-accent/50">
                <p className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  <span>
                    {projectNumber(p.slug)} · {p.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-accent">
                    <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                    In progress
                  </span>
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-tight text-white">
                  <Link
                    href={`/projects/${p.slug}`}
                    className="after:absolute after:inset-0 after:content-[''] group-hover:text-accent-strong"
                  >
                    {p.title}
                  </Link>
                </h3>
                {p.role && <p className="mt-1 text-sm text-slate-400">{p.role}</p>}
                <p className="mt-4 text-sm leading-relaxed text-slate-300">{p.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {p.tags.map((t) => (
                    <li key={t}>
                      <Pill className="px-2.5 py-0.5 text-[11px]">{t}</Pill>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                  <ProjectLinks project={p} />
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400 group-hover:text-accent">
                    Details <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
