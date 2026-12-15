// Dedicated pillar page for /web-development-services. As a static segment it
// takes precedence over the [...slug] catch-all for this one URL; the URL and
// canonical are unchanged. The services.ts entry still feeds the nav, sitemap,
// related-link labels and the legacy /services/web-development-services redirect.
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { WebDevelopmentPillar } from "@/components/services-pillar/WebDevelopmentPillar";
import { CAPABILITIES, WDS_META, WDS_PATH } from "@/data/web-development-pillar";
import { getMetadata } from "@/lib/metadata";
import { withEditedSeo } from "@/lib/cms/metadata";
import { contextualBlogLinks } from "@/lib/cms/blog-posts";
import { locationLinks } from "@/lib/related";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";

const baseMetadata: Metadata = getMetadata({
  title: WDS_META.title,
  description: WDS_META.description,
  slug: WDS_PATH.slice(1),
  imagePath: WDS_META.ogImage,
});

// Edited-page SEO from the ERP (Part B), applied on the server.
export function generateMetadata() {
  return withEditedSeo(WDS_PATH, baseMetadata);
}

/** The capability child pages, read from the in-content links. */
function capabilityOffers() {
  return CAPABILITIES.map((cap) => {
    const link = cap.body.find((part) => typeof part !== "string");
    return { name: cap.title, url: link && typeof link !== "string" ? absoluteUrl(link.href) : undefined };
  }).filter((offer) => offer.url);
}

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${absoluteUrl(WDS_PATH)}#service`,
  name: WDS_META.name,
  serviceType: "Web Development",
  description: WDS_META.description,
  url: absoluteUrl(WDS_PATH),
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "Country", name: "United States" },
  audience: { "@type": "BusinessAudience", audienceType: "US businesses, from startups to enterprises" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Web development capabilities",
    itemListElement: capabilityOffers().map((offer) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: offer.name, url: offer.url },
    })),
  },
};

export default async function WebDevelopmentServicesPage() {
  const articles = await contextualBlogLinks(WDS_PATH);

  return (
    <>
      {/* Service + BreadcrumbList. No FAQPage: Google limits FAQ rich results
          to government and health sites. No ratings or price ranges. */}
      <JsonLd data={serviceJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: WDS_META.name, path: WDS_PATH },
        ])}
      />
      <WebDevelopmentPillar />
      <RelatedPages heading="Related articles" links={articles} />
      <RelatedPages heading="Web development services by city" links={locationLinks()} />
    </>
  );
}
