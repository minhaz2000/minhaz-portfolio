import { skills } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Pill } from "@/components/ui/Pill";

/** Skills as a ruled table: group name in the margin, tags on the right. No levels or percentages. */
export function Skills() {
  return (
    <Section id="skills">
      <dl>
        {skills.map((group, i) => (
          <Reveal key={group.title} delay={Math.min(i, 3) * 0.04}>
            <div className="grid gap-4 border-t border-line py-6 md:grid-cols-[14rem_1fr] md:gap-10">
              <dt className="flex items-baseline justify-between gap-4 md:block">
                <span className="font-serif text-xl text-white">{group.title}</span>
                <span className="font-mono text-[11px] text-slate-500 md:mt-1 md:block">
                  {String(group.items.length).padStart(2, "0")} items
                </span>
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Pill variant="neutral">{item}</Pill>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
