"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { Trophy } from "lucide-react";
import { projectCategories, projects } from "@/data/content";
import { cn } from "@/lib/utils";
import { Pill } from "@/components/ui/Pill";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { ProjectLinks } from "@/components/ui/ProjectLinks";

type Filter = (typeof projectCategories)[number];

/**
 * Filterable project grid. Each card links to /projects/[slug]
 * (a "stretched" title link covers the card; repo/demo links sit above it).
 */
// In-progress projects have their own section (ProjectsInProgress).
const gridProjects = projects.filter((p) => !p.inProgress);
const count = (f: Filter) => (f === "All" ? gridProjects.length : gridProjects.filter((p) => p.category === f).length);
// only show filter tabs that have projects
const filters = projectCategories.filter((f) => count(f) > 0);

export function ProjectsGrid({ covers }: { covers: Record<string, boolean> }) {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? gridProjects : gridProjects.filter((p) => p.category === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="-mx-5 flex gap-x-1 overflow-x-auto border-b border-line px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "-mb-px shrink-0 whitespace-nowrap border-b px-3 py-2.5 text-sm transition-colors",
              filter === f ? "border-accent text-white" : "border-transparent text-slate-400 hover:text-white",
            )}
          >
            {f}
            <span className="ml-2 font-mono text-[11px] text-slate-400">{count(f)}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence initial={false}>
          {visible.map((p) => {
            const n = projects.indexOf(p) + 1;
            return (
              <m.li
                key={p.slug}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
              >
                <article className="group relative flex h-full flex-col border border-line bg-navy-900/40 transition duration-300 hover:border-accent/40 motion-safe:hover:-translate-y-1">
                  <ProjectCover
                    project={p}
                    available={covers[p.slug]}
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[16/10] border-b border-line"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <p className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      <span>
                        P-{String(n).padStart(2, "0")} · {p.category}
                      </span>
                      {p.inProgress && (
                        <span className="inline-flex items-center gap-1.5 text-accent">
                          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                          In progress
                        </span>
                      )}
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

                    {p.badge && !p.inProgress && (
                      <p className="mt-3 flex items-start gap-2 text-sm text-accent">
                        <Trophy className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                        {p.badge}
                      </p>
                    )}

                    <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-300">{p.summary}</p>

                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                      {p.tags.map((t) => (
                        <li key={t}>
                          <Pill className="px-2.5 py-0.5 text-[11px]">{t}</Pill>
                        </li>
                      ))}
                    </ul>

                    <ProjectLinks project={p} className="mt-auto pt-6" />
                  </div>
                </article>
              </m.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </>
  );
}
