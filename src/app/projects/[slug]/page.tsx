import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Trophy } from "lucide-react";
import { projects } from "@/data/content";
import { imageSize, publicFileExists } from "@/lib/assets";
import { projectNumber } from "@/lib/projects";
import { Pill } from "@/components/ui/Pill";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { ProjectLinks } from "@/components/ui/ProjectLinks";

/**
 * One static page per project, generated at build time.
 * Unknown slugs get a real HTTP 404 from src/proxy.ts.
 */
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Page not found" };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { url: `/projects/${slug}`, title: project.title, description: project.summary },
  };
}

/**
 * Render the whole page in one pass (no Suspense fallback): every valid slug is
 * prerendered, and src/proxy.ts sends a 404 for unknown slugs before we get here.
 * A Suspense fallback here made the static HTML show an empty box first and swap
 * the content in afterwards, which moved the footer (layout shift on slow phones).
 * `instant = false` acknowledges that navigating here waits for the (prerendered) page.
 */
export const instant = false;

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-8">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400 hover:text-accent"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        All projects
      </Link>
      <ProjectDetail slug={slug} />
    </div>
  );
}

async function ProjectDetail({ slug }: { slug: string }) {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const prev = projects[index - 1];
  const next = projects[index + 1];
  const gallery = project.gallery.filter((g) => publicFileExists(g.src));

  const facts = [
    { label: "Category", value: project.category },
    project.role && { label: "Role", value: project.role },
    project.badge && { label: project.inProgress ? "Status" : "Result", value: project.badge },
  ].filter((f): f is { label: string; value: string } => Boolean(f));

  return (
    <article className="mt-10">
      <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
        <span className="text-accent">{projectNumber(project.slug)}</span> / {project.category}
      </p>
      <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-white sm:text-6xl">{project.title}</h1>
      {project.badge && !project.inProgress && (
        <p className="mt-4 flex items-center gap-2 text-accent">
          <Trophy className="size-4" aria-hidden="true" />
          {project.badge}
        </p>
      )}

      {/* real images are shown uncropped; the placeholder keeps a 2:1 box */}
      <ProjectCover
        project={project}
        available={publicFileExists(project.cover)}
        natural={await imageSize(project.cover)}
        sizes="(min-width: 1152px) 1088px, 100vw"
        priority
        className="mt-10 aspect-[16/8] border border-line"
      />

      <div className="mt-12 grid gap-12 md:grid-cols-[1fr_18rem]">
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-slate-300">
          {project.description.map((para) => (
            <p key={para.slice(0, 40)}>{para}</p>
          ))}
        </div>

        <aside className="space-y-8 border-t border-line pt-6 md:border-t-0 md:border-l md:pl-8 md:pt-0">
          <dl className="space-y-5">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">{f.label}</dt>
                <dd className="mt-1 text-slate-200">{f.value}</dd>
              </div>
            ))}
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">Stack</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <Pill key={t} className="px-2.5 py-0.5 text-[11px]">
                    {t}
                  </Pill>
                ))}
              </dd>
            </div>
          </dl>
          <ProjectLinks project={project} />
        </aside>
      </div>

      {gallery.length > 0 && (
        <section aria-labelledby="gallery-title" className="mt-16">
          <h2 id="gallery-title" className="font-mono text-xs uppercase tracking-wider text-slate-400">
            Gallery
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {gallery.map((g) => (
              <li key={g.src} className="relative aspect-[4/3] overflow-hidden border border-line">
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label="More projects" className="mt-20 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
        {prev ? (
          <Link href={`/projects/${prev.slug}`} className="group">
            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              <ArrowLeft className="size-3.5" aria-hidden="true" /> Previous
            </span>
            <span className="mt-1 block font-serif text-xl text-slate-200 group-hover:text-accent">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/projects/${next.slug}`} className="group sm:text-right">
            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-400 sm:justify-end">
              Next <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
            <span className="mt-1 block font-serif text-xl text-slate-200 group-hover:text-accent">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
