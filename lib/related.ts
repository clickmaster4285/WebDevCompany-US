import { pages } from "@/data/tech-serv-industry";
import { getServiceBySlug, type ServicePageData } from "@/data/services";
import { costData } from "@/data/costdata";
import { comparisons } from "@/data/comparisons";
import { getAllLocationPages } from "@/data/locationdata";
import { faqPages } from "@/data/faq-pages";
import { blogs } from "@/data/blogs";
import { caseStudies } from "@/data/case-studies";

export const INDUSTRY_HUBS: Record<string, { href: string; label: string }> = {
  healthcare: { href: "/industries/healthcare-web-development", label: "Healthcare" },
  "law-firm": { href: "/industries/law-firm-web-development", label: "Law firms" },
  "real-estate": { href: "/industries/real-estate-web-development", label: "Real estate" },
  fintech: { href: "/industries/fintech-web-development", label: "Fintech" },
  startups: { href: "/industries/saas-web-development", label: "SaaS and startups" },
  saas: { href: "/industries/saas-web-development", label: "SaaS" },
  manufacturing: { href: "/industries/manufacturing-web-development", label: "Manufacturing" },
  ecommerce: { href: "/industries/ecommerce-web-development", label: "eCommerce" },
  hospitality: { href: "/industries/hospitality-web-development", label: "Hospitality" },
  education: { href: "/industries/education-web-development", label: "Education" },
  dental: { href: "/industries/dental-web-development", label: "Dental" },
  construction: { href: "/industries/construction-web-development", label: "Construction" },
  nonprofit: { href: "/industries/nonprofit-web-development", label: "Nonprofit" },
};

const SERVICE_COST: Record<string, string> = {
  "web-development-services": "web-development-cost",
  "shopify-development": "shopify-development-cost",
  "ecommerce-development": "ecommerce-website-cost",
  "wordpress-development": "wordpress-development-cost",
  "saas-development": "saas-development-cost",
  "web-design-services": "web-design-cost",
  "website-redesign-services": "website-redesign-cost",
  "web-application-development": "web-application-cost",
  "shopify-plus-development": "shopify-plus-cost",
};

// Blog guides that cover exactly the topic of a service page.
const SERVICE_GUIDES: Record<string, readonly string[]> = {
  "website-speed-optimization": ["core-web-vitals-guide"],
  "web-design-services": ["web-design-examples"],
  "saas-development": ["what-is-saas-development"],
  "custom-web-development": ["what-is-custom-web-development"],
  "wordpress-development": ["wordpress-alternatives"],
  "cms-development": ["wordpress-alternatives"],
  "shopify-development": ["best-shopify-development-companies"],
  "ai-chatbot-development": ["best-ai-chatbot-platforms"],
};

// Case studies whose project is the service itself.
const SERVICE_CASE_STUDIES: Record<string, readonly string[]> = {
  "ecommerce-development": ["ecommerce-fashion-marketplace-platform"],
};

export type RelatedLink = {
  href: string;
  label: string;
  description?: string;
};

export function serviceIndustryPages(serviceSlug: string): RelatedLink[] {
  return Object.entries(pages)
    .filter(([key]) => key.startsWith(`${serviceSlug}/`))
    .map(([key, page]) => ({
      href: `/${key}`,
      label: page.title,
      description: page.hero.description,
    }));
}

/** Descriptive anchor text for service links where the page title alone is generic. */
const SERVICE_LINK_LABELS: Record<string, string> = {
  "shopify-development": "Shopify web development services",
  "ecommerce-development": "eCommerce web development services",
  "custom-web-development": "Custom web development services",
};

export function relatedLinksForService(service: ServicePageData): RelatedLink[] {
  const links: RelatedLink[] = [];
  const costSlug = SERVICE_COST[service.slug];
  const cost = costSlug ? costData[costSlug] : undefined;
  if (cost) {
    links.push({
      href: `/costs/${cost.slug}`,
      label: cost.title,
      description: "Pricing guidance for this service",
    });
  }

  for (const href of service.internalLinks ?? []) {
    const slug = href.replace(/^\/|\/$/g, "");
    if (!slug || slug === service.slug) continue;
    const related = getServiceBySlug(slug);
    links.push({
      href: `/${slug}`,
      label: SERVICE_LINK_LABELS[slug] ?? related?.title ?? slug.replace(/-/g, " "),
    });
  }

  if (service.slug === "web-development-services" || service.slug === "custom-web-development") {
    links.push({
      href: "/blogs/web-development-company",
      label: "What to look for in a web development company",
      description: "How to compare firms before you hire",
    });
  }

  for (const slug of SERVICE_GUIDES[service.slug] ?? []) {
    const post = blogs.find((item) => item.slug === slug);
    if (post) {
      links.push({ href: `/blogs/${post.slug}`, label: post.title, description: "Related guide" });
    }
  }

  for (const slug of SERVICE_CASE_STUDIES[service.slug] ?? []) {
    const study = caseStudies.find((item) => item.slug === slug);
    if (study) {
      links.push({ href: `/case-studies/${study.slug}`, label: study.title, description: "Case study" });
    }
  }

  links.push(
    { href: "/case-studies", label: "Case studies", description: "Dated project outcomes" },
    { href: "/industries", label: "All industries" },
    { href: "/locations", label: "All cities" },
  );

  return dedupe(links);
}

export function serviceForCost(costSlug: string): RelatedLink | undefined {
  const entry = Object.entries(SERVICE_COST).find(([, cost]) => cost === costSlug);
  if (!entry) return undefined;
  const service = getServiceBySlug(entry[0]);
  if (!service) return undefined;
  return { href: `/${service.slug}`, label: service.title, description: "Service overview" };
}

export function industryLinksFromSlug(slug: string): RelatedLink[] {
  const links: RelatedLink[] = [];
  for (const [token, hub] of Object.entries(INDUSTRY_HUBS)) {
    if (slug.includes(token)) links.push(hub);
  }
  return dedupe(links);
}

function dedupe(links: RelatedLink[]): RelatedLink[] {
  const seen = new Set<string>();
  return links.filter((link) => {
    if (seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });
}

const COMPARISONS_FOR_SERVICE: Record<string, string[]> = {
  "web-development-services": ["custom-vs-template-website", "nextjs-vs-react"],
  "custom-web-development": ["custom-vs-template-website", "mern-vs-laravel", "nextjs-vs-react"],
  "web-application-development": ["mern-vs-laravel", "nextjs-vs-react", "react-vs-angular"],
  "full-stack-development": ["mern-vs-laravel", "nextjs-vs-react"],
  "wordpress-development": ["wordpress-vs-shopify", "webflow-vs-wordpress", "wordpress-vs-webflow-vs-shopify"],
  "shopify-development": ["wordpress-vs-shopify", "shopify-vs-woocommerce", "shopify-vs-magento", "wordpress-vs-webflow-vs-shopify"],
  "woocommerce-development": ["shopify-vs-woocommerce", "wordpress-vs-shopify"],
  "magento-development": ["shopify-vs-magento"],
  "ecommerce-development": ["shopify-vs-woocommerce", "shopify-vs-magento", "headless-vs-traditional-commerce", "wordpress-vs-shopify"],
  "headless-commerce-development": ["headless-vs-traditional-commerce"],
  "shopify-plus-development": ["shopify-vs-magento", "headless-vs-traditional-commerce"],
  "web-design-services": ["webflow-vs-wordpress", "custom-vs-template-website", "wordpress-vs-webflow-vs-shopify"],
  "saas-development": ["custom-vs-template-website", "nextjs-vs-react", "react-vs-angular"],
};

function comparisonLink(slug: string): RelatedLink | undefined {
  const comparison = comparisons.find((item) => item.slug === slug);
  if (!comparison?.slug) return undefined;
  return {
    href: `/compare/${comparison.slug}`,
    label: comparison.title,
    description: comparison.excerpt,
  };
}

export function comparisonLinksForService(serviceSlug: string): RelatedLink[] {
  const slugs = COMPARISONS_FOR_SERVICE[serviceSlug] ?? [];
  return dedupe(
    slugs.flatMap((slug) => {
      const link = comparisonLink(slug);
      return link ? [link] : [];
    }),
  );
}

export function allComparisonLinks(): RelatedLink[] {
  return dedupe(
    comparisons.flatMap((comparison) => {
      if (typeof comparison.slug !== "string") return [];
      return [{
        href: `/compare/${comparison.slug}`,
        label: comparison.title,
        description: comparison.excerpt,
      }];
    }),
  );
}

export function serviceLinksForComparison(comparisonSlug: string): RelatedLink[] {
  const links: RelatedLink[] = [{ href: "/compare", label: "All comparisons", description: "Every platform and approach comparison" }];
  for (const [serviceSlug, comparisonSlugs] of Object.entries(COMPARISONS_FOR_SERVICE)) {
    if (!comparisonSlugs.includes(comparisonSlug)) continue;
    const service = getServiceBySlug(serviceSlug);
    if (!service) continue;
    links.push({
      href: `/${service.slug}`,
      label: service.title,
      description: "Service this comparison informs",
    });
  }
  return dedupe(links);
}

export function locationLinks(): RelatedLink[] {
  return getAllLocationPages().map((location) => ({
    href: `/locations/${location.slug}`,
    label: `${location.city} web development company`,
    description: `${location.city}, ${location.state}`,
  }));
}

export function relatedLinksForCombo(key: string): RelatedLink[] {
  const [serviceSlug, industryToken] = key.split("/");
  const links: RelatedLink[] = [];
  const service = serviceSlug ? getServiceBySlug(serviceSlug) : undefined;
  if (service) {
    links.push({
      href: `/${service.slug}`,
      label: service.title,
      description: "Service overview",
    });
  }
  const hub = industryToken ? INDUSTRY_HUBS[industryToken] : undefined;
  if (hub) {
    links.push({
      href: hub.href,
      label: `${hub.label} industry`,
      description: "Industry overview",
    });
  }
  for (const [otherKey, page] of Object.entries(pages)) {
    if (otherKey === key) continue;
    const [otherService, otherIndustry] = otherKey.split("/");
    if (otherService !== serviceSlug && otherIndustry !== industryToken) continue;
    links.push({
      href: `/${otherKey}`,
      label: page.title,
      description: otherService === serviceSlug ? "Same service, another industry" : "Related industry page",
    });
  }
  return dedupe(links);
}

export function comboLinksForIndustrySlug(industrySlug: string): RelatedLink[] {
  const tokens = Object.entries(INDUSTRY_HUBS)
    .filter(([, hub]) => hub.href === `/industries/${industrySlug}`)
    .map(([token]) => token);
  if (!tokens.length) return [];
  return dedupe(
    Object.entries(pages)
      .filter(([key]) => tokens.some((token) => key.endsWith(`/${token}`)))
      .map(([key, page]) => ({
        href: `/${key}`,
        label: page.title,
        description: page.hero.description,
      })),
  );
}

const TOPIC_STOPWORDS = new Set(
  "a an the to of for is it my i do does how what why can should vs website web site your you be in on and or isnt cost".split(" "),
);
const topicWords = (slug: string) =>
  new Set(slug.split("-").filter((word) => !TOPIC_STOPWORDS.has(word)));

/**
 * Ranks sibling pages by topic: shared slug words (x2), then `bonus`
 * (e.g. same linked service), then closeness in the list, so every page in
 * a set gets linked from its nearest topical neighbours rather than every
 * page linking to the same first few entries.
 */
function rankSiblings<T>(
  items: T[],
  slugOf: (item: T) => string,
  slug: string,
  count: number,
  bonus: (current: T, other: T) => number = () => 0,
): T[] {
  const index = items.findIndex((item) => slugOf(item) === slug);
  if (index === -1) return [];
  const current = items[index];
  const words = topicWords(slug);
  const total = items.length;
  return items
    .map((item, i) => {
      const shared = [...topicWords(slugOf(item))].filter((word) => words.has(word)).length;
      const distance = Math.min((i - index + total) % total, (index - i + total) % total);
      return { item, i, score: shared * 2 + bonus(current, item), distance };
    })
    .filter(({ i }) => i !== index)
    .sort((a, b) => b.score - a.score || a.distance - b.distance || b.i - a.i)
    .slice(0, count)
    .map(({ item }) => item);
}

const faqServiceUrl = (faq: (typeof faqPages)[number]) =>
  faq.aboveTheFold?.secondaryCta?.url?.replace(/\/$/, "") ?? "";

/** Five topically related FAQ pages: each FAQ page then has 2+ FAQ inlinks. */
export function relatedFaqLinks(slug: string, count = 5): RelatedLink[] {
  return rankSiblings(faqPages, (faq) => faq.slug, slug, count, (a, b) =>
    faqServiceUrl(a) !== "" && faqServiceUrl(a) === faqServiceUrl(b) ? 2 : 0,
  ).map((faq) => ({ href: `/faqs/${faq.slug}`, label: faq.page.title }));
}

/** Five topically related cost guides (previously always the first four). */
export function relatedCostLinks(slug: string, count = 5): RelatedLink[] {
  return rankSiblings(Object.values(costData), (cost) => cost.slug, slug, count).map(
    (cost) => ({ href: `/costs/${cost.slug}`, label: cost.title }),
  );
}

/** Three related blog posts: same category first, then topic and list proximity. */
export function relatedBlogLinks(slug: string, count = 3): RelatedLink[] {
  return rankSiblings(blogs, (post) => post.slug, slug, count, (a, b) =>
    a.category === b.category ? 2 : 0,
  ).map((post) => ({ href: `/blogs/${post.slug}`, label: post.title }));
}
