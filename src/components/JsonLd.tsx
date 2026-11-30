import { toJsonLdString } from "@/lib/jsonld";

/** Renders schema.org structured data. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdString(data) }} />;
}
