// lib/schema/contactSchema.ts
import { siteConfig } from "@/lib/siteConfig";

export function generateContactSchema() {
  const SITE_URL = siteConfig.url.replace(/\/$/, ""); // Removes trailing slash if present
  const contactUrl = `${SITE_URL}/contact`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "url": contactUrl,
        "name": "Contact ClickMasters",
        "description": "Get in touch with ClickMasters — request a free consultation, ask about pricing, or start your next web development project.",
        "mainEntity": { "@id": `${SITE_URL}/#organization` },
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
            { "@type": "ListItem", "position": 2, "name": "Contact", "item": contactUrl }
          ]
        }
      }
    ]
  };
}