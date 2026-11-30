import { skills } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Pill } from "@/components/ui/Pill";

/** Skills as a ruled table: group name in the margin, tags on the right. No levels or percentages. */
export function Skills() {
  return (
    <Section id="skills">
      <ul>
        {skills.map((group, i) => (
          <li key={group.title}>
            <Reveal delay={Math.min(i, 3) * 0.04}>
              <div className="grid gap-4 border-t border-line py-6 md:grid-cols-[14rem_1fr] md:gap-10">
                <div className="flex items-baseline justify-between gap-4 md:block">
                  <h3 className="font-serif text-xl text-white">{group.title}</h3>
                  <span className="font-mono text-[11px] text-slate-400 md:mt-1 md:block">
                    {String(group.items.length).padStart(2, "0")} items
                  </span>
                </div>
                <ul className="flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                  {group.items.map((item) => (
                    <li key={item}>
                      <Pill variant="neutral">{item}</Pill>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
