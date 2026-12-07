import { metadata as layoutMetadata } from "./layout";
import { withEditedSeo } from "@/lib/cms/metadata";
import { TechnologiesHero } from '@/components/technologies/TechnologiesHero';
import { TechnologiesSearch } from '@/components/technologies/TechnologiesSearch';
import { TechnologiesGrid } from '@/components/technologies/TechnologiesGrid';
import { technologies } from '@/data/technologies';
import { JsonLd } from "@/components/seo/JsonLd";
import { hubPageJsonLd } from "@/lib/schema/hubSchema";

export default function TechnologiesPage() {
  return (
    <>
      <JsonLd
        data={hubPageJsonLd({
          name: "Technologies",
          path: "/technologies",
          description: String(layoutMetadata.description ?? ""),
          items: technologies.map((tech) => ({ name: tech.title, path: `/technologies/${tech.slug}` })),
        })}
      />
      <TechnologiesHero />
      <TechnologiesSearch technologies={technologies} />
      <TechnologiesGrid technologies={technologies} />
    </>
  );
}


// Edited-page SEO from the ERP (Part B), applied on the server.
export function generateMetadata() {
  return withEditedSeo("/technologies", layoutMetadata);
}
