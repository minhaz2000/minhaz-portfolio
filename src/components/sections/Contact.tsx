import { Mail } from "lucide-react";
import { contact, identity } from "@/data/content";
import { hasValue } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SocialIcon } from "@/components/ui/icons";
import { ContactForm } from "./ContactForm";

export function Contact() {
  // LinkedIn and GitHub beside the form (GitHub appears once its URL is filled in)
  const socials = identity.socials.filter((s) => (s.key === "linkedin" || s.key === "github") && hasValue(s.href));

  return (
    <Section id="contact">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal>
          <p className="max-w-md font-serif text-2xl leading-snug text-slate-100">{contact.intro}</p>
          <ul className="mt-10 space-y-4 border-t border-line pt-8">
            <li>
              <a href={`mailto:${identity.email}`} className="group inline-flex items-center gap-3 text-slate-200 hover:text-accent">
                <Mail className="size-5 text-slate-400 group-hover:text-accent" aria-hidden="true" />
                <span className="break-all">{identity.email}</span>
              </a>
            </li>
            {socials.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 text-slate-200 hover:text-accent"
                >
                  <SocialIcon name={s.key} className="size-5 text-slate-400 group-hover:text-accent" />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 font-mono text-xs text-slate-500">{identity.location}</p>
        </Reveal>

        <Reveal delay={0.08}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
