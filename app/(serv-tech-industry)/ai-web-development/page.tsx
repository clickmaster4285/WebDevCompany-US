// Dedicated AI development pillar at /ai-web-development (URL kept: it's in
// the nav, internal links and sitemap). As a static segment it takes
// precedence over the [...slug] catch-all for this URL only. The services.ts
// entry still feeds the nav, sitemap and related links.
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { AiPillar } from "@/components/services-pillar/AiPillar";
import { AI_META, AI_PATH, AI_SERVICES } from "@/data/ai-pillar";
import { getMetadata } from "@/lib/metadata";
import { withEditedSeo } from "@/lib/cms/metadata";
import { contextualBlogLinks } from "@/lib/cms/blog-posts";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";

const baseMetadata: Metadata = getMetadata({
  title: AI_META.title,
  description: AI_META.description,
  slug: AI_PATH.slice(1),
  imagePath: AI_META.ogImage,
});

// Edited-page SEO from the ERP (Part B), applied on the server.
export function generateMetadata() {
  return withEditedSeo(AI_PATH, baseMetadata);
}

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${absoluteUrl(AI_PATH)}#service`,
  name: "AI Development and Integration Services",
  serviceType: "AI Development",
  description: AI_META.description,
  url: absoluteUrl(AI_PATH),
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "Country", name: "United States" },
  audience: { "@type": "BusinessAudience", audienceType: "US businesses, from startups to enterprises" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AI development and integration services",
    // The chatbot has its own page; the other services point at their section here.
    itemListElement: AI_SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        url: service.href ? absoluteUrl(service.href) : `${absoluteUrl(AI_PATH)}#${service.id}`,
      },
    })),
  },
};

export default async function AiDevelopmentPage() {
  const articles = await contextualBlogLinks(AI_PATH);

  return (
    <>
      {/* Service + BreadcrumbList. No FAQPage, ratings, prices or statistics in schema. */}
      <JsonLd data={serviceJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: AI_META.name, path: AI_PATH },
        ])}
      />
      <AiPillar />
      <RelatedPages heading="Related articles" links={articles} />
    </>
  );
}
