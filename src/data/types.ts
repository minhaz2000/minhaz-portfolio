/**
 * Type definitions for all site content.
 * The actual content lives in `content.ts`; components only read from it.
 *
 * Convention for missing values: any string that starts with "TODO" is treated
 * as "not provided yet". Components hide links/icons whose value is a TODO
 * (see `hasValue()` in `src/lib/utils.ts`).
 */

export type Link = {
  label: string;
  href: string;
};

export type SocialKey = "email" | "linkedin" | "github" | "scholar" | "orcid";

export type Social = {
  key: SocialKey;
  label: string;
  /** URL, or a "TODO: ..." string if not available yet (the icon is then hidden). */
  href: string;
};

export type Identity = {
  name: string;
  shortName: string;
  monogram: string;
  title: string;
  location: string;
  email: string;
  socials: Social[];
  /** Path under /public. A placeholder is shown until the file exists. */
  photo: string;
  /** Path under /public. The CV button is disabled until the file exists. */
  cv: string;
};

export type NavItem = {
  /** id of the section on the home page */
  id: string;
  label: string;
  /** other section ids that should also highlight this nav item */
  includes?: string[];
};

export type HeroButton = {
  label: string;
  /** "#section-id", a path, or the special value "cv" (links to identity.cv) */
  target: string;
  variant: "primary" | "secondary";
};

export type Hero = {
  tagline: string;
  oneLiner: string;
  buttons: HeroButton[];
  stats: { value: string; label: string }[];
  seeking: string;
};

export type About = {
  heading: string;
  paragraphs: string[];
};

export type ResearchInterest = {
  title: string;
  description: string;
};

export type Author = {
  name: string;
  /** true for the site owner (rendered in bold) */
  isMe?: boolean;
  /** equal-contribution marker (*) */
  equal?: boolean;
};

export type PublishedPaper = {
  /** used as BibTeX key */
  id: string;
  title: string;
  authors: Author[];
  journal: string;
  publisher: string;
  volume: string;
  article: string;
  /** ISO date, e.g. "2026-10-14" */
  date: string;
  openAccess: boolean;
  badge: string;
  summary: string;
  /** key results, shown as large figures, e.g. { value: "99.10 ± 0.22%", label: "Accuracy on BRISC 2025" } */
  results: { value: string; label: string }[];
  note?: string;
  links: {
    paper: string;
    doi: string;
    code: string;
  };
};

export type PaperUnderReview = {
  title: string;
  venue: string;
  submitted: string;
  status: string;
};

export type ResearchInProgressItem = {
  title: string;
};

export type Experience = {
  role: string;
  organization: string;
  period: string;
  location: string;
  points: string[];
};

export type ProjectCategory =
  | "AI Systems"
  | "Research"
  | "Computer Vision"
  | "Course Projects";

export type Project = {
  /** used in the URL: /projects/[slug] */
  slug: string;
  title: string;
  role?: string;
  /** short result / status badge, e.g. "Top 10, DIU AI Innovation Hackathon 2026" */
  badge?: string;
  inProgress?: boolean;
  category: ProjectCategory;
  /** 2–3 lines for the card */
  summary: string;
  /** full description for the detail page (one string per paragraph) */
  description: string[];
  tags: string[];
  links: {
    repo?: string;
    demo?: string;
    /** button text for `demo`, default "Live demo" (e.g. "Project site") */
    demoLabel?: string;
  };
  /** Path under /public. A placeholder graphic is shown until the file exists. */
  cover: string;
  /** Extra images for the detail page (paths under /public). */
  gallery: { src: string; alt: string }[];
};

export type Award = {
  /** display date, e.g. "Jul 2026" or "2026" */
  date: string;
  /** result, e.g. "Finalist" — edit this one field when a result changes */
  result: string;
  event: string;
  detail?: string;
  /** optional note, e.g. upcoming final round */
  note?: string;
  /** optional project slug, links the award to /projects/[slug] */
  project?: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type Education = {
  degree: string;
  institution: string;
  period: string;
  score: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  url?: string;
};

export type LeadershipItem = {
  role: string;
  context: string;
  detail?: string;
};

export type GalleryEvent = {
  slug: string;
  name: string;
};

export type GalleryPhoto = {
  /** Path under /public, normally /gallery/<event-slug>/<file> */
  src: string;
  alt: string;
  caption: string;
  /** must match a GalleryEvent.slug */
  event: string;
  /** show in the home-page teaser */
  featured?: boolean;
};

export type Contact = {
  heading: string;
  intro: string;
  subjects: string[];
};

export type Footer = {
  builtWith: string;
};

/** Small label + heading shown at the top of each home-page section. */
export type SectionMeta = {
  label: string;
  title: string;
};
