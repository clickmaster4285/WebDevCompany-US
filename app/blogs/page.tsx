import { metadata as layoutMetadata } from "./layout";
import { withEditedSeo } from "@/lib/cms/metadata";
import { BlogsPage } from "@/components/blogs/BlogsPage";
import { blogs } from "@/data/blogs";
import { JsonLd } from "@/components/seo/JsonLd";
import { hubPageJsonLd } from "@/lib/schema/hubSchema";

export default function Page() {
  return (
    <>
      <JsonLd
        data={hubPageJsonLd({
          name: "Blog",
          path: "/blogs",
          description: String(layoutMetadata.description ?? ""),
          items: blogs.map((post) => ({ name: post.title, path: `/blogs/${post.slug}` })),
        })}
      />
      <BlogsPage />
    </>
  );
}

// Edited-page SEO from the ERP (Part B), applied on the server.
export function generateMetadata() {
  return withEditedSeo("/blogs", layoutMetadata);
}
