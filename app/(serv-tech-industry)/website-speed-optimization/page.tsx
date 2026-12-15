// Dedicated performance pillar at /website-speed-optimization (URL kept: it's
// in the nav, the services hub and sitemap). As a static segment it takes
// precedence over the [...slug] catch-all for this URL only. The services.ts
// entry still feeds the nav, sitemap and related links.
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { PerformancePillar } from "@/components/services-pillar/PerformancePillar";
import { PERF_META, PERF_PATH, PERF_SERVICES } from "@/data/performance-pillar";
import { getMetadata } from "@/lib/metadata";
import { withEditedSeo } from "@/lib/cms/metadata";
import { contextualBlogLinks } from "@/lib/cms/blog-posts";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";

const baseMetadata: Metadata = getMetadata({
  title: PERF_META.title,
  description: PERF_META.description,
  slug: PERF_PATH.slice(1),
  imagePath: PERF_META.ogImage,
});

// Edited-page SEO from the ERP (Part B), applied on the server.
export function generateMetadata() {
  return withEditedSeo(PERF_PATH, baseMetadata);
}

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${absoluteUrl(PERF_PATH)}#service`,
  name: "Website Performance Optimization Services",
  serviceType: "Website Performance Optimization",
  description: PERF_META.description,
  url: absoluteUrl(PERF_PATH),
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "Country", name: "United States" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Website performance and maintenance services",
    // Maintenance has its own page; the other services point at their section here.
    itemListElement: PERF_SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        url: service.href ? absoluteUrl(service.href) : `${absoluteUrl(PERF_PATH)}#${service.id}`,
      },
    })),
  },
};

export default async function WebsitePerformancePage() {
  const articles = await contextualBlogLinks(PERF_PATH);

  return (
    <>
      {/* Service + BreadcrumbList. No FAQPage, ratings or performance guarantees in schema. */}
      <JsonLd data={serviceJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: PERF_META.name, path: PERF_PATH },
        ])}
      />
      <PerformancePillar />
      <RelatedPages heading="Related articles" links={articles} />
    </>
  );
}
