import { ExternalLink } from "lucide-react";
import { papersUnderReview, publications } from "@/data/content";
import type { PublishedPaper } from "@/data/types";
import { hasValue } from "@/lib/utils";
import { formatDate, toBibtex } from "@/lib/bibtex";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CopyButton } from "@/components/ui/CopyButton";
import { GitHubIcon } from "@/components/ui/icons";

function Authors({ paper }: { paper: PublishedPaper }) {
  const hasEqual = paper.authors.some((a) => a.equal);
  return (
    <>
      <p className="mt-4 text-sm leading-relaxed text-slate-400">
        {paper.authors.map((a, i) => (
          <span key={a.name}>
            {a.isMe ? <strong className="font-semibold text-white">{a.name}</strong> : a.name}
            {a.equal && (
              <sup className="text-accent" aria-label="equal contribution">
                *
              </sup>
            )}
            {i < paper.authors.length - 1 && ", "}
          </span>
        ))}
      </p>
      {hasEqual && <p className="mt-1 font-mono text-[11px] text-slate-500">* Equal contribution</p>}
    </>
  );
}

/** One published paper, laid out like an entry in an academic CV. */
function PaperEntry({ paper }: { paper: PublishedPaper }) {
  const bibtex = toBibtex(paper);
  const links = [
    { label: "Paper", href: paper.links.paper, icon: <ExternalLink className="size-3.5" aria-hidden="true" /> },
    { label: "DOI", href: hasValue(paper.links.doi) ? `https://doi.org/${paper.links.doi}` : paper.links.doi, icon: <ExternalLink className="size-3.5" aria-hidden="true" /> },
    { label: "Code", href: paper.links.code, icon: <GitHubIcon className="size-3.5" /> },
  ].filter((l) => hasValue(l.href));

  return (
    <article className="grid gap-6 border-t border-line pt-8 md:grid-cols-[8rem_1fr] md:gap-10">
      {/* year in the margin */}
      <div className="font-serif text-4xl text-slate-500 md:text-5xl">{paper.date.slice(0, 4)}</div>

      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-wider">
          <span className="text-slate-400">Journal article</span>
          {paper.openAccess && <span className="text-slate-400">· Open access</span>}
          <span className="border border-accent/40 px-2 py-0.5 text-accent">{paper.badge}</span>
        </div>

        <h3 className="mt-4 max-w-3xl font-serif text-2xl leading-snug text-white sm:text-3xl">{paper.title}</h3>
        <Authors paper={paper} />

        <p className="mt-3 text-sm text-slate-300">
          <em className="font-serif text-base">{paper.journal}</em> ({paper.publisher}), Vol. {paper.volume}, Article{" "}
          {paper.article}, {formatDate(paper.date)}
        </p>

        <p className="mt-6 max-w-3xl leading-relaxed text-slate-300">{paper.summary}</p>

        {/* key results as figures */}
        <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-6">
          {paper.results.map((r) => (
            <div key={r.label}>
              <dt className="sr-only">{r.label}</dt>
              <dd className="font-serif text-3xl text-white sm:text-4xl">{r.value}</dd>
              <dd aria-hidden="true" className="mt-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                {r.label}
              </dd>
            </div>
          ))}
        </dl>

        {paper.note && <p className="mt-6 font-mono text-xs text-slate-500">Note: {paper.note}</p>}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-accent/60 hover:text-accent"
            >
              {l.icon}
              {l.label}
            </a>
          ))}
          <CopyButton text={bibtex} label="Copy BibTeX" />
        </div>

        <details className="group mt-4 max-w-3xl">
          <summary className="cursor-pointer font-mono text-xs text-slate-500 hover:text-slate-300">
            View BibTeX
          </summary>
          <pre className="mt-3 overflow-x-auto border border-line bg-navy-900 p-4 font-mono text-xs leading-relaxed text-slate-300">
            {bibtex}
          </pre>
        </details>
      </div>
    </article>
  );
}

export function Publications() {
  return (
    <Section id="publications">
      <div className="space-y-12">
        {publications.map((paper) => (
          <Reveal key={paper.id}>
            <PaperEntry paper={paper} />
          </Reveal>
        ))}
      </div>

      {papersUnderReview.length > 0 && (
        <Reveal className="mt-16">
          <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400">Under review</h3>
          <ul className="mt-4 space-y-4">
            {papersUnderReview.map((p) => (
              <li key={p.title} className="grid gap-2 border-t border-line pt-6 md:grid-cols-[8rem_1fr] md:gap-10">
                <span className="font-mono text-xs text-slate-500">{p.submitted}</span>
                <div>
                  <p className="max-w-3xl font-serif text-xl leading-snug text-white">{p.title}</p>
                  <p className="mt-2 text-sm text-slate-400">
                    Submitted to <em className="font-serif text-base text-slate-300">{p.venue}</em>
                  </p>
                  <p className="mt-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    <span className="size-1.5 rounded-full border border-slate-400" aria-hidden="true" />
                    {p.status}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </Section>
  );
}
