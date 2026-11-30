import { education, identity, publications, researchInterests } from "@/data/content";
import { hasValue } from "./utils";
import { siteUrl } from "./site";

/*
 * Structured data (schema.org JSON-LD) so search engines understand
 * who the site is about and which paper is published.
 */

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: identity.name,
    alternateName: identity.shortName,
    jobTitle: identity.title,
    url: siteUrl,
    email: `mailto:${identity.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
    alumniOf: { "@type": "CollegeOrUniversity", name: education[0].institution },
    knowsAbout: researchInterests.map((r) => r.title),
    // only filled-in profile links (TODOs are skipped)
    sameAs: identity.socials.filter((s) => s.key !== "email" && hasValue(s.href)).map((s) => s.href),
  };
}

export function articlesJsonLd() {
  return publications.map((paper) => ({
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: paper.title,
    name: paper.title,
    abstract: paper.summary,
    datePublished: paper.date,
    author: paper.authors.map((a) =>
      a.isMe ? { "@id": `${siteUrl}/#person`, "@type": "Person", name: a.name } : { "@type": "Person", name: a.name },
    ),
    isPartOf: {
      "@type": "PublicationVolume",
      volumeNumber: paper.volume,
      isPartOf: { "@type": "Periodical", name: paper.journal },
    },
    publisher: { "@type": "Organization", name: paper.publisher },
    isAccessibleForFree: paper.openAccess,
    ...(hasValue(paper.links.doi) && {
      identifier: { "@type": "PropertyValue", propertyID: "DOI", value: paper.links.doi },
      sameAs: `https://doi.org/${paper.links.doi}`,
    }),
    ...(hasValue(paper.links.paper) && { url: paper.links.paper }),
  }));
}

/** Serialise for a <script type="application/ld+json"> tag (escapes "<"). */
export function toJsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
