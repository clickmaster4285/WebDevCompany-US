import FAQsPage from "./FaqsIndex";
import { metadata as layoutMetadata } from "./layout";
import { withEditedSeo } from "@/lib/cms/metadata";
import { faqPages } from "@/data/faq-pages";
import { JsonLd } from "@/components/seo/JsonLd";
import { hubPageJsonLd } from "@/lib/schema/hubSchema";

// Server wrapper so this route can apply ERP edited-page SEO (a client
// component page can't export generateMetadata). Renders the same page.
export function generateMetadata() {
  return withEditedSeo("/faqs", layoutMetadata);
}

export default function Page() {
  return (
    <>
      <JsonLd
        data={hubPageJsonLd({
          name: "FAQs",
          path: "/faqs",
          description: String(layoutMetadata.description ?? ""),
          items: faqPages.map((faq) => ({ name: faq.page.title, path: `/faqs/${faq.slug}` })),
        })}
      />
      <FAQsPage />
    </>
  );
}
