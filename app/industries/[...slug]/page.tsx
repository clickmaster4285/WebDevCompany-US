// app/industries/[...slug]/page.tsx
import { industriesData } from '@/data/industries';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import IndustryPageClient from './IndustryPageClient';
import { JsonLd } from '@/components/seo/JsonLd';
import { RelatedPages } from '@/components/seo/RelatedPages';
import { comboLinksForIndustrySlug } from '@/lib/related';
import { breadcrumbJsonLd, clampDescription, SITE_URL } from '@/lib/seo';
import { withEditedSeo } from "@/lib/cms/metadata";

// Industry slugs that have their own folder under app/industries/ (static segments win over
// this catch-all). Keep their entries in data/industries.ts: they feed the /industries index
// card and the sitemap script.
const DEDICATED_INDUSTRY_ROUTES = new Set(['education-web-development']);

// 1. Pre-render all pages at build time
export async function generateStaticParams() {
  const params: { slug: string[] }[] = [];

  // Generate params for all industry slugs. Slugs with a dedicated static route under
  // app/industries/ are skipped so the two routes never prerender the same path.
  for (const slug of Object.keys(industriesData)) {
    if (DEDICATED_INDUSTRY_ROUTES.has(slug)) continue;
    params.push({ slug: [slug] });
  }

  return params;
}

import { getMetadata } from "@/lib/metadata";

// 2. Dynamic SEO Metadata (Next.js 15/16 compatible)
async function baseGenerateMetadata({ 
  params 
}: { 
  params: Promise<{ slug: string[] }> 
}): Promise<Metadata> {
  const { slug } = await params;
  const slugKey = slug[0];

  const pageData = industriesData[slugKey];
  if (!pageData) return { title: 'Page Not Found' };

  return getMetadata({
    title: pageData.title,
    description: pageData.metaDescription,
    slug: `industries/${slugKey}`,
  });
}

// 3. The Page Component (Next.js 15/16 compatible)
export default async function IndustriesPage({ 
  params 
}: { 
  params: Promise<{ slug: string[] }> 
}) {
  const { slug } = await params;
  const slugKey = slug[0];

  const pageData = industriesData[slugKey];
  if (!pageData) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Industries', path: '/industries' },
          { name: pageData.title, path: `/industries/${pageData.slug}` },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: pageData.title,
          description: clampDescription(pageData.metaDescription),
          url: `${SITE_URL}/industries/${pageData.slug}`,
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: pageData.title.replace(/ Web Development$/, '') || 'United States',
        }}
      />
      <IndustryPageClient data={pageData} />
      <RelatedPages
        heading="Related service pages"
        links={comboLinksForIndustrySlug(pageData.slug)}
      />
    </>
  );
}

// Edited-page SEO from the ERP (Part B), applied on the server.
export async function generateMetadata(
  props: Parameters<typeof baseGenerateMetadata>[0],
) {
  const { slug } = await props.params;
  return withEditedSeo(
    `/industries/${[slug].flat().join("/")}`,
    await baseGenerateMetadata(props),
  );
}
