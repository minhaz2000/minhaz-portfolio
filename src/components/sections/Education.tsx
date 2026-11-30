import { ExternalLink } from "lucide-react";
import { certifications, education } from "@/data/content";
import { hasValue } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

/** Education (left) and certifications (right), each as a ruled list. */
export function Education() {
  return (
    <Section id="education">
      <div className="grid gap-16 lg:grid-cols-[3fr_2fr] lg:gap-20">
        <Reveal>
          <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400">Education</h3>
          <ol className="mt-4">
            {education.map((e) => (
              <li key={e.degree} className="border-t border-line py-6 sm:grid sm:grid-cols-[1fr_auto] sm:gap-x-6">
                <div>
                  <p className="font-serif text-xl leading-snug text-white sm:text-2xl">{e.degree}</p>
                  <p className="mt-1 text-slate-400">{e.institution}</p>
                </div>
                {/* phones: a line under the institution; larger screens: right-hand column */}
                <p className="mt-2 font-mono text-xs leading-relaxed text-slate-400 sm:mt-0 sm:text-right">
                  {e.period}
                  <span className="text-accent sm:mt-1 sm:block">
                    <span className="sm:hidden"> · </span>
                    {e.score}
                  </span>
                </p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.08}>
          <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400">Certifications</h3>
          <ul className="mt-4">
            {certifications.map((c) => (
              <li key={c.title} className="border-t border-line py-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{c.date}</p>
                <p className="mt-1.5 leading-snug text-slate-100">
                  {hasValue(c.url) ? (
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-accent"
                    >
                      {c.title}
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    c.title
                  )}
                </p>
                <p className="mt-1 text-sm text-slate-400">{c.issuer}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
