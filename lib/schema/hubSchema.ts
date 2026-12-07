import { SITE_URL, absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";

type HubItem = { name: string; path: string };

/**
 * JSON-LD for a hub/listing page: a BreadcrumbList plus a CollectionPage
 * (or WebPage) tied to the sitewide WebSite and Organization nodes emitted by
 * app/layout.tsx. When `items` is given, the page's links are listed as an
 * ItemList so the hub's children are explicit.
 */
export function hubPageJsonLd({
  name,
  path,
  description,
  items,
  type = "CollectionPage",
}: {
  name: string;
  path: string;
  description: string;
  items?: HubItem[];
  type?: "CollectionPage" | "WebPage";
}) {
  const url = absoluteUrl(path);
  return [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name, path },
    ]),
    {
      "@context": "https://schema.org",
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: "en-US",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      ...(items?.length && {
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: items.length,
          itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            url: absoluteUrl(item.path),
          })),
        },
      }),
    },
  ];
}
