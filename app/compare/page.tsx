import type { Metadata } from "next";
import { getMetadata } from "@/lib/metadata";
import { ComparePage } from "@/components/compare/ComparePage";
import { withEditedSeo } from "@/lib/cms/metadata";
import { comparisons } from "@/data/comparisons";
import { JsonLd } from "@/components/seo/JsonLd";
import { hubPageJsonLd } from "@/lib/schema/hubSchema";

const baseMetadata: Metadata = getMetadata({
  title: "Web Platform & Technology Comparisons",
  description: "Side-by-side comparisons of web technologies, platforms, and development approaches to help you make informed decisions.",
  slug: "compare",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={hubPageJsonLd({
          name: "Comparisons",
          path: "/compare",
          description: String(baseMetadata.description ?? ""),
          items: comparisons.map((c) => ({ name: c.title, path: `/compare/${c.slug}` })),
        })}
      />
      <ComparePage />
    </>
  );
}

// Edited-page SEO from the ERP (Part B), applied on the server.
export function generateMetadata() {
  return withEditedSeo("/compare", baseMetadata);
}
