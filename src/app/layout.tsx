import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { hero, identity, researchInterests } from "@/data/content";
import { siteUrl } from "@/lib/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SiteBackground } from "@/components/hero-bg/SiteBackground";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// Serif for the name, tagline and headings (academic feel)
// Only weight 400 is used, which keeps the font files small.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

/**
 * Site-wide SEO defaults. Pages override title/description where needed.
 * Canonical URLs are set per page (home, gallery, projects), never here,
 * so no page can inherit the home page's canonical by accident.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${identity.name} · ${identity.title}`,
    template: `%s | ${identity.name}`,
  },
  description: hero.oneLiner,
  applicationName: identity.name,
  authors: [{ name: identity.name, url: siteUrl }],
  creator: identity.name,
  keywords: [
    identity.name,
    "medical imaging",
    "deep learning",
    "machine learning engineer",
    ...researchInterests.map((r) => r.title),
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: identity.name,
    title: `${identity.name} · ${identity.title}`,
    description: hero.oneLiner,
  },
  twitter: {
    card: "summary_large_image",
    title: `${identity.name} · ${identity.title}`,
    description: hero.oneLiner,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // lets Next.js turn off smooth scrolling during route changes
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        {/* focus target for "Back to top" */}
        <div id="top" tabIndex={-1} className="outline-none" />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-navy-950"
        >
          Skip to content
        </a>
        {/* fixed, full-screen animated background behind every page */}
        <SiteBackground />
        <MotionProvider>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
        {/* Vercel Analytics only exists on Vercel deployments (avoids a 404 elsewhere) */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
