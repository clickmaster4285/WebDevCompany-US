// app/services/page.tsx: the services hub (parent of every service page).
import { Metadata } from "next";
import { getMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { hubPageJsonLd } from "@/lib/schema/hubSchema";
import { allComparisonLinks, locationLinks } from "@/lib/related";
import { withEditedSeo } from "@/lib/cms/metadata";
import { ServicesPillar } from "@/components/services-pillar/ServicesPillar";
import { ALL_PILLAR_SERVICES, SERVICES_PILLAR_META } from "@/data/services-pillar";

const baseMetadata: Metadata = getMetadata({
  title: SERVICES_PILLAR_META.title,
  description: SERVICES_PILLAR_META.description,
  slug: "services",
  imagePath: SERVICES_PILLAR_META.ogImage,
});

export default function ServicesMainPage() {
  return (
    <>
      {/* BreadcrumbList (Home › Services) + CollectionPage with an ItemList of every service.
          No FAQPage: Google limits FAQ rich results to government and health sites. */}
      <JsonLd
        data={hubPageJsonLd({
          name: SERVICES_PILLAR_META.name,
          path: "/services",
          description: SERVICES_PILLAR_META.description,
          items: ALL_PILLAR_SERVICES.map((s) => ({ name: s.title, path: s.href })),
        })}
      />
      <ServicesPillar />
      <RelatedPages heading="Web development services by city" links={locationLinks()} />
      <RelatedPages heading="Platform and technology comparisons" links={allComparisonLinks()} />
    </>
  );
}

// Edited-page SEO from the ERP (Part B), applied on the server.
export function generateMetadata() {
  return withEditedSeo("/services", baseMetadata);
}
