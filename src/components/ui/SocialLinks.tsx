import { identity } from "@/data/content";
import { hasValue, cn } from "@/lib/utils";
import { SocialIcon } from "./icons";

/** Row of social icons. Entries whose href is a TODO are hidden. */
export function SocialLinks({ className }: { className?: string }) {
  const links = identity.socials.filter((s) => hasValue(s.href));
  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {links.map((s) => {
        const external = !s.href.startsWith("mailto:");
        return (
          <li key={s.key}>
            <a
              href={s.href}
              aria-label={s.label}
              title={s.label}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="grid size-10 place-items-center rounded-md text-slate-400 transition-colors hover:text-accent"
            >
              <SocialIcon name={s.key} className="size-5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
