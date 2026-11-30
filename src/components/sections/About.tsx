import Image from "next/image";
import { about, education, identity } from "@/data/content";
import { publicFileExists } from "@/lib/assets";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

/** Corner registration marks, like a figure frame in a paper. */
function CornerMarks() {
  const base = "absolute size-3 border-accent/70";
  return (
    <>
      <span className={`${base} -left-px -top-px border-l border-t`} />
      <span className={`${base} -right-px -top-px border-r border-t`} />
      <span className={`${base} -bottom-px -left-px border-b border-l`} />
      <span className={`${base} -bottom-px -right-px border-b border-r`} />
    </>
  );
}

export function About() {
  const hasPhoto = publicFileExists(identity.photo);
  const degree = education[0];

  const facts = [
    { label: "Based in", value: identity.location },
    { label: "Studying", value: `${degree.degree}, ${degree.institution}` },
    { label: "Email", value: identity.email, href: `mailto:${identity.email}` },
  ];

  return (
    <Section id="about">
      <div className="grid gap-12 md:grid-cols-[1fr_260px] md:gap-20">
        <Reveal className="max-w-2xl space-y-5 text-base leading-[1.8] text-slate-300 sm:text-[17px]">
          {about.paragraphs.map((p, i) => (
            <p
              key={p.slice(0, 32)}
              // serif drop cap on the first paragraph
              className={
                i === 0
                  ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-accent"
                  : undefined
              }
            >
              {p}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <figure className="mx-auto w-52 md:w-full">
            <div className="relative aspect-[4/5] border border-line bg-navy-900">
              <CornerMarks />
              {hasPhoto ? (
                <Image
                  src={identity.photo}
                  alt={`Portrait of ${identity.name}`}
                  fill
                  sizes="(min-width: 768px) 260px, 208px"
                  className="object-cover p-1.5"
                />
              ) : (
                // Placeholder until public/images/profile.jpg is added
                <div className="grid size-full place-items-center">
                  <span className="font-serif text-5xl italic text-slate-500" aria-hidden="true">
                    {identity.monogram}
                  </span>
                </div>
              )}
            </div>
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Fig. 1 · {identity.name}
            </figcaption>
          </figure>

          <dl className="mt-8 space-y-4 border-t border-line pt-6 text-sm">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{f.label}</dt>
                <dd className="mt-1 text-slate-200">
                  {f.href ? (
                    <a href={f.href} className="break-all underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent">
                      {f.value}
                    </a>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
