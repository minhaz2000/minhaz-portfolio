import { ArrowRight, Download, Mail } from "lucide-react";
import { hero, identity } from "@/data/content";
import { publicFileExists } from "@/lib/assets";
import { ButtonLink } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";

/**
 * Hero. Text is rendered without entrance animation on purpose,
 * so the largest element paints immediately (better LCP).
 */
export function Hero() {
  const cvAvailable = publicFileExists(identity.cv);

  // "cv" buttons are hidden until the PDF exists in /public.
  const buttons = hero.buttons.filter((b) => b.target !== "cv" || cvAvailable);
  const [first, ...rest] = identity.title.split("·").map((s) => s.trim());

  return (
    // the animated background is site-wide (SiteBackground in the layout); #hero controls its dimming
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate -mt-16 flex min-h-[92svh] items-center pt-16"
    >

      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        {/* currently seeking */}
        <p className="flex max-w-xl gap-3 border-l border-accent pl-4 text-sm leading-relaxed text-slate-300">
          <span className="shrink-0 pt-px font-mono text-[11px] uppercase tracking-widest text-accent">
            Seeking
          </span>
          <span>{hero.seeking}</span>
        </p>

        <h1
          id="hero-title"
          className="mt-10 font-serif text-5xl font-normal leading-[1.05] tracking-tight text-white sm:text-7xl"
        >
          {identity.name}
        </h1>

        <p className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-slate-400 sm:text-sm sm:tracking-[0.18em]">
          {first}
          {rest.map((r) => (
            <span key={r}>
              <span className="mx-3 text-accent" aria-hidden="true">/</span>
              {r}
            </span>
          ))}
        </p>

        <p className="mt-10 max-w-3xl font-serif text-3xl italic leading-snug text-slate-100 sm:text-4xl">
          {hero.tagline}
        </p>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">{hero.oneLiner}</p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {buttons.map((b) => {
            const isCv = b.target === "cv";
            return (
              <ButtonLink
                key={b.label}
                variant={b.variant}
                href={isCv ? identity.cv : b.target}
                {...(isCv && { download: true })}
              >
                {b.label}
                {isCv ? (
                  <Download className="size-4" aria-hidden="true" />
                ) : b.target === "#contact" ? (
                  <Mail className="size-4" aria-hidden="true" />
                ) : (
                  <ArrowRight className="size-4" aria-hidden="true" />
                )}
              </ButtonLink>
            );
          })}
          <SocialLinks className="ml-1" />
        </div>

        {/* facts row: serif numbers, mono labels, hairline dividers */}
        <dl className="mt-16 grid max-w-3xl grid-cols-2 gap-y-6 border-t border-line pt-6 sm:grid-cols-4">
          {hero.stats.map((s, i) => (
            <div
              key={s.label}
              className={i % 2 === 1 ? "border-l border-line pl-5 sm:pl-6" : i > 0 ? "sm:border-l sm:border-line sm:pl-6" : ""}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-serif text-4xl text-white">{s.value}</dd>
              <dd aria-hidden="true" className="mt-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
