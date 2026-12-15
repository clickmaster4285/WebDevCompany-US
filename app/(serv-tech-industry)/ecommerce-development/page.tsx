// Dedicated pillar page for /ecommerce-development. As a static segment it
// takes precedence over the [...slug] catch-all for this URL only; combo pages
// such as /ecommerce-development/manufacturing still render through the
// catch-all. The services.ts entry still feeds the nav, sitemap and related links.
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { EcommercePillar } from "@/components/services-pillar/EcommercePillar";
import { ECOM_META, ECOM_PATH, PLATFORMS } from "@/data/ecommerce-pillar";
import { getMetadata } from "@/lib/metadata";
import { withEditedSeo } from "@/lib/cms/metadata";
import { contextualBlogLinks } from "@/lib/cms/blog-posts";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";

const baseMetadata: Metadata = getMetadata({
  title: ECOM_META.title,
  description: ECOM_META.description,
  slug: ECOM_PATH.slice(1),
  imagePath: ECOM_META.ogImage,
});

// Edited-page SEO from the ERP (Part B), applied on the server.
export function generateMetadata() {
  return withEditedSeo(ECOM_PATH, baseMetadata);
}

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${absoluteUrl(ECOM_PATH)}#service`,
  name: "Ecommerce Development Services",
  serviceType: "Ecommerce Development",
  description: ECOM_META.description,
  url: absoluteUrl(ECOM_PATH),
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "Country", name: "United States" },
  audience: { "@type": "BusinessAudience", audienceType: "US retail, DTC and B2B brands" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Ecommerce platform development",
    itemListElement: PLATFORMS.columns.map((platform) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: `${platform.name} development`, url: absoluteUrl(platform.href) },
    })),
  },
};

export default async function EcommerceDevelopmentPage() {
  const articles = await contextualBlogLinks(ECOM_PATH);

  return (
    <>
      {/* Service + BreadcrumbList. No FAQPage, ratings or price ranges in schema. */}
      <JsonLd data={serviceJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: ECOM_META.name, path: ECOM_PATH },
        ])}
      />
      <EcommercePillar />
      <RelatedPages heading="Related articles" links={articles} />
    </>
  );
}
