// Dedicated pillar page for /web-design-services. As a static segment it takes
// precedence over the [...slug] catch-all for this URL only; the industry
// combo pages (/web-design-services/ecommerce, /law-firm, /education,
// /hospitality) still render through the catch-all. The services.ts entry
// still feeds the nav, sitemap and related links.
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { WebDesignPillar } from "@/components/services-pillar/WebDesignPillar";
import { WD_META, WD_PATH, WD_SERVICES } from "@/data/web-design-pillar";
import { getMetadata } from "@/lib/metadata";
import { withEditedSeo } from "@/lib/cms/metadata";
import { contextualBlogLinks } from "@/lib/cms/blog-posts";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";

const baseMetadata: Metadata = getMetadata({
  title: WD_META.title,
  description: WD_META.description,
  slug: WD_PATH.slice(1),
  imagePath: WD_META.ogImage,
});

// Edited-page SEO from the ERP (Part B), applied on the server.
export function generateMetadata() {
  return withEditedSeo(WD_PATH, baseMetadata);
}

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${absoluteUrl(WD_PATH)}#service`,
  name: "Web Design and UI/UX Design Services",
  serviceType: "Web Design",
  description: WD_META.description,
  url: absoluteUrl(WD_PATH),
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "Country", name: "United States" },
  audience: { "@type": "BusinessAudience", audienceType: "US businesses, from startups to enterprises" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Web design and UI/UX services",
    // No dedicated pages exist for most design services, so each offer points at its section on this page.
    itemListElement: WD_SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.title, url: `${absoluteUrl(WD_PATH)}#${service.id}` },
    })),
  },
};

export default async function WebDesignServicesPage() {
  const articles = await contextualBlogLinks(WD_PATH);

  return (
    <>
      {/* Service + BreadcrumbList. No FAQPage, ratings or price ranges in schema. */}
      <JsonLd data={serviceJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: WD_META.name, path: WD_PATH },
        ])}
      />
      <WebDesignPillar />
      <RelatedPages heading="Related articles" links={articles} />
    </>
  );
}
