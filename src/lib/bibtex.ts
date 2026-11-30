import type { Author, PublishedPaper } from "@/data/types";
import { hasValue } from "./utils";

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** "Md. Minhazur Rahman Mim" → "Mim, Md. Minhazur Rahman" (last word = family name). */
function bibName(author: Author): string {
  const parts = author.name.trim().split(/\s+/);
  if (parts.length < 2) return author.name;
  const last = parts.pop();
  return `${last}, ${parts.join(" ")}`;
}

/** Escape the few characters that break BibTeX values. */
function esc(value: string): string {
  return value.replace(/([&%$#_])/g, "\\$1");
}

/**
 * Builds a BibTeX entry from the publication fields in content.ts.
 * While the DOI is still a TODO, the entry keeps it visibly marked as TODO.
 */
export function toBibtex(paper: PublishedPaper): string {
  const [year, month] = paper.date.split("-");
  const fields: [string, string][] = [
    ["title", `{${esc(paper.title)}}`],
    ["author", paper.authors.map(bibName).join(" and ")],
    ["journal", esc(paper.journal)],
    ["volume", paper.volume],
    ["pages", paper.article],
    ["year", year],
    ["month", MONTHS[Number(month) - 1]],
    ["publisher", esc(paper.publisher)],
    ["doi", hasValue(paper.links.doi) ? paper.links.doi : "TODO"],
  ];
  if (hasValue(paper.links.paper)) fields.push(["url", paper.links.paper]);

  // month is a BibTeX macro (oct), so it is written without braces
  const body = fields
    .map(([k, v]) => `  ${k.padEnd(9)} = ${k === "month" ? v : `{${v}}`}`)
    .join(",\n");
  return `@article{${paper.id},\n${body}\n}`;
}

/** "2026-10-14" → "14 Oct 2026" (no Date object, so it is safe to prerender). */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  const month = MONTHS[Number(m) - 1];
  return `${Number(d)} ${month[0].toUpperCase()}${month.slice(1)} ${y}`;
}
