import CaseStudiesPage from "./CaseStudiesIndex";
import { metadata as layoutMetadata } from "./layout";
import { withEditedSeo } from "@/lib/cms/metadata";
import { caseStudies } from "@/data/case-studies";
import { JsonLd } from "@/components/seo/JsonLd";
import { hubPageJsonLd } from "@/lib/schema/hubSchema";

// Server wrapper so this route can apply ERP edited-page SEO (a client
// component page can't export generateMetadata). Renders the same page.
export function generateMetadata() {
  return withEditedSeo("/case-studies", layoutMetadata);
}

export default function Page() {
  return (
    <>
      <JsonLd
        data={hubPageJsonLd({
          name: "Case Studies",
          path: "/case-studies",
          description: String(layoutMetadata.description ?? ""),
          items: caseStudies.map((study) => ({ name: study.title, path: `/case-studies/${study.slug}` })),
        })}
      />
      <CaseStudiesPage />
    </>
  );
}
