"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { identity, nav } from "@/data/content";
import { cn } from "@/lib/utils";

/**
 * Sticky top navbar with anchor links, active-section highlight
 * and a mobile hamburger menu.
 */
export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Highlight the nav item whose section is in the middle of the viewport.
  useEffect(() => {
    if (!isHome) return;
    // section id -> nav item id
    const owner = new Map<string, string>();
    for (const item of nav) {
      owner.set(item.id, item.id);
      item.includes?.forEach((id) => owner.set(id, item.id));
    }
    const sections = [...owner.keys()]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(owner.get(entry.target.id) ?? null);
        }
      },
      // a thin band around 40% from the top of the viewport
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));

    // clear the highlight while the hero is on screen
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < window.innerHeight * 0.4) setActive(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // On sub-pages, anchor links point back to the home page.
  const href = (id: string) => (isHome ? `#${id}` : `/#${id}`);
  // Highlight: the section in view on the home page; "Projects" on project pages.
  const current = isHome ? active : pathname.startsWith("/projects") ? "projects" : null;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors",
        scrolled || open || !isHome
          ? "border-line bg-navy-950/85 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-baseline gap-3 rounded-sm" aria-label={`${identity.name}, home`}>
          <span className="font-serif text-xl text-white">{identity.shortName}</span>
          <span className="hidden font-mono text-[11px] tracking-widest text-slate-400 sm:inline">
            {identity.monogram}
          </span>
        </Link>

        {/* desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={href(item.id)}
                aria-current={current === item.id ? "true" : undefined}
                className={cn(
                  "relative px-3 py-2 text-sm transition-colors",
                  "after:absolute after:inset-x-3 after:-bottom-px after:h-px after:origin-left after:bg-accent after:transition-transform",
                  current === item.id
                    ? "text-white after:scale-x-100"
                    : "text-slate-400 after:scale-x-0 hover:text-white",
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* mobile toggle */}
        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg text-slate-200 hover:bg-navy-800 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </nav>

      {/* mobile menu */}
      {open && (
        <ul
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-y border-line bg-navy-950 px-5 pb-4 pt-2 shadow-2xl shadow-black/40 lg:hidden"
        >
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={href(item.id)}
                onClick={() => setOpen(false)}
                aria-current={current === item.id ? "true" : undefined}
                className={cn(
                  "block rounded-md px-3 py-3 text-base",
                  current === item.id ? "text-accent" : "text-slate-200 hover:bg-navy-800",
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
