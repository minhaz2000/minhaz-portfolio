import { footer, identity } from "@/data/content";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { BackToTop } from "./BackToTop";

/**
 * The year comes from BUILD_YEAR (set in next.config.ts at build time),
 * because Cache Components does not allow `new Date()` in a static page.
 * It updates on every deploy.
 */
const year = process.env.BUILD_YEAR;

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 sm:flex-row sm:justify-between sm:px-8">
        <div className="text-center text-sm text-slate-400 sm:text-left">
          <p>
            © {year} {identity.name}
          </p>
          <p className="mt-1 font-mono text-xs text-slate-400">{footer.builtWith}</p>
        </div>
        <SocialLinks />
        <BackToTop />
      </div>
    </footer>
  );
}
