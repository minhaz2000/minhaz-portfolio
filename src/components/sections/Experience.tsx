import { experience } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

/** Experience: period and place in the margin, role and details on the right. */
export function Experience() {
  return (
    <Section id="experience">
      <ol className="space-y-12">
        {experience.map((job) => (
          <li key={`${job.role}-${job.period}`}>
            <Reveal className="grid gap-4 border-t border-line pt-8 md:grid-cols-[12rem_1fr] md:gap-10">
              <div className="font-mono text-xs leading-relaxed text-slate-400">
                <p className="text-slate-200">{job.period}</p>
                <p>{job.location}</p>
              </div>
              <div>
                <h3 className="font-serif text-2xl text-white">{job.role}</h3>
                <p className="mt-1 text-slate-400">{job.organization}</p>
                <ul className="mt-6 max-w-3xl space-y-3">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-4 leading-relaxed text-slate-300">
                      <span className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
