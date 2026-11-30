import { leadership } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

/** Leadership & volunteering: role in the margin, context on the right. */
export function Leadership() {
  return (
    <Section id="leadership">
      <ul>
        {leadership.map((item, i) => (
          <li key={`${item.role}-${item.context}`}>
            <Reveal delay={Math.min(i, 3) * 0.04}>
              <div className="grid gap-1 border-t border-line py-5 md:grid-cols-[14rem_1fr] md:gap-10">
                <p className="font-mono text-xs uppercase tracking-wider text-accent md:pt-1">{item.role}</p>
                <div>
                  <p className="text-lg leading-snug text-slate-100">{item.context}</p>
                  {item.detail && <p className="mt-1 font-mono text-xs text-slate-400">{item.detail}</p>}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
