import { researchInterests } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"];

/** Research interests as a ruled, numbered index rather than boxed cards. */
export function ResearchInterests() {
  return (
    <Section id="research">
      <ol className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
        {researchInterests.map((item, i) => (
          <li key={item.title} className="border-t border-line">
            <Reveal delay={(i % 3) * 0.06} className="py-6">
              <span className="font-mono text-xs text-accent">{ROMAN[i] ?? i + 1}.</span>
              <h3 className="mt-2 font-serif text-xl text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
