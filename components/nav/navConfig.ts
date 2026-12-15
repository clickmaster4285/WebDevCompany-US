// Site navigation: one source for the desktop mega menu and the mobile menu.
//
// Every href below is an existing route (checked against the build's
// prerender manifest). Do not add a link here unless the page exists and is
// indexable: no placeholders, no empty or noindex pages.

export type NavLinkItem = {
  label: string;
  href: string;
  description?: string;
};

export type NavColumn = {
  heading: string;
  description?: string;
  links: NavLinkItem[];
};

export type NavGroup = {
  id: string;
  label: string;
  /** Section landing page, shown as the panel's "view all" link. */
  overview: NavLinkItem;
  columns: NavColumn[];
  /** Path prefixes that mark this group active, besides its own links. */
  activePrefixes?: string[];
  /** Desktop panel layout. */
  size: "mega" | "wide" | "compact";
  /**
   * Desktop: the label is a link to `overview.href`, and a separate chevron
   * button opens the panel (hover still opens it too).
   */
  labelIsLink?: boolean;
};

export const NAV_GROUPS: NavGroup[] = [
  {
    id: "services",
    label: "Services",
    size: "mega",
    labelIsLink: true,
    overview: {
      label: "All services",
      href: "/services",
      description: "Web development, design, eCommerce and AI services for US businesses.",
    },
    activePrefixes: ["/services", "/technologies"],
    columns: [
      {
        heading: "Web development",
        description: "Custom sites, web apps and platforms.",
        links: [
          { label: "Web development services", href: "/web-development-services" },
          { label: "Custom web development", href: "/custom-web-development" },
          { label: "Web application development", href: "/web-application-development" },
          { label: "SaaS development", href: "/saas-development" },
          { label: "Enterprise web development", href: "/enterprise-web-development" },
          { label: "Full-stack development", href: "/full-stack-development" },
          { label: "API development", href: "/api-development" },
        ],
      },
      {
        heading: "eCommerce",
        description: "Online stores that convert.",
        links: [
          { label: "eCommerce development", href: "/ecommerce-development" },
          { label: "Shopify development", href: "/shopify-development" },
          { label: "Shopify Plus development", href: "/shopify-plus-development" },
          { label: "WooCommerce development", href: "/woocommerce-development" },
          { label: "Magento development", href: "/magento-development" },
          { label: "Headless commerce", href: "/headless-commerce-development" },
        ],
      },
      {
        heading: "Design & CMS",
        description: "UI/UX, redesigns and content platforms.",
        links: [
          { label: "Web design (UI/UX)", href: "/web-design-services" },
          { label: "Website redesign", href: "/website-redesign-services" },
          { label: "WordPress development", href: "/wordpress-development" },
          { label: "CMS development", href: "/cms-development" },
        ],
      },
      {
        heading: "AI, speed & support",
        description: "Smarter, faster, well-maintained sites.",
        links: [
          { label: "AI web development", href: "/ai-web-development" },
          { label: "AI chatbot development", href: "/ai-chatbot-development" },
          { label: "Website speed optimization", href: "/website-speed-optimization" },
          { label: "Website maintenance & support", href: "/website-maintenance-services" },
        ],
      },
      {
        heading: "Technologies",
        description: "The stacks we build with.",
        links: [
          { label: "React development", href: "/technologies/react-development" },
          { label: "Next.js development", href: "/technologies/nextjs-development" },
          { label: "Node.js development", href: "/technologies/nodejs-development" },
          { label: "MERN stack development", href: "/technologies/mern-stack-development" },
          { label: "Laravel development", href: "/technologies/laravel-application-development" },
          { label: "Django development", href: "/technologies/django-application-development" },
          { label: "All technologies", href: "/technologies" },
        ],
      },
    ],
  },
  {
    id: "industries",
    label: "Industries",
    size: "wide",
    overview: {
      label: "All industries",
      href: "/industries",
      description: "Web development shaped around how your industry works.",
    },
    columns: [
      {
        heading: "Industries we serve",
        links: [
          { label: "Healthcare", href: "/industries/healthcare-web-development" },
          { label: "Dental practices", href: "/industries/dental-web-development" },
          { label: "Law firms", href: "/industries/law-firm-web-development" },
          { label: "Fintech & financial services", href: "/industries/fintech-web-development" },
          { label: "SaaS & tech", href: "/industries/saas-web-development" },
          { label: "eCommerce & retail", href: "/industries/ecommerce-web-development" },
          { label: "Real estate", href: "/industries/real-estate-web-development" },
          { label: "Construction", href: "/industries/construction-web-development" },
          { label: "Manufacturing", href: "/industries/manufacturing-web-development" },
          { label: "Hospitality", href: "/industries/hospitality-web-development" },
          { label: "Education", href: "/industries/education-web-development" },
          { label: "Nonprofits", href: "/industries/nonprofit-web-development" },
        ],
      },
    ],
  },
  {
    id: "work",
    label: "Our Work",
    size: "compact",
    overview: {
      label: "All case studies",
      href: "/case-studies",
      description: "Platforms we have designed, built and shipped.",
    },
    columns: [
      {
        heading: "Case studies",
        links: [
          {
            label: "PropTech portfolio platform",
            href: "/case-studies/proptech-build-to-rent-portfolio-management",
          },
          {
            label: "FinTech wealth platform",
            href: "/case-studies/fintech-wealth-management-platform",
          },
          {
            label: "Housing allocations platform",
            href: "/case-studies/govtech-housing-allocations-platform",
          },
          {
            label: "Frailty assessment tool",
            href: "/case-studies/healthtech-frailty-assessment-tool",
          },
          {
            label: "Fashion marketplace",
            href: "/case-studies/ecommerce-fashion-marketplace-platform",
          },
        ],
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    size: "compact",
    overview: {
      label: "Blog",
      href: "/blogs",
      description: "Guides and articles on building and growing websites.",
    },
    activePrefixes: ["/blogs", "/blog"],
    columns: [
      {
        heading: "Learn",
        links: [
          { label: "Blog", href: "/blogs", description: "Articles on web development and growth" },
          { label: "Cost guides", href: "/costs", description: "What websites and web apps cost" },
          { label: "Comparisons", href: "/compare", description: "Platforms and frameworks side by side" },
          { label: "FAQs", href: "/faqs", description: "Answers about process, pricing and timelines" },
        ],
      },
    ],
  },
  {
    id: "about",
    label: "About",
    size: "compact",
    overview: {
      label: "About ClickMasters",
      href: "/about",
      description: "Who we are and how we work.",
    },
    columns: [
      {
        heading: "Company",
        links: [
          { label: "About ClickMasters", href: "/about", description: "Our team and approach" },
          { label: "Locations we serve", href: "/locations", description: "US cities we work with" },
          { label: "Contact us", href: "/contact", description: "Talk to our team" },
        ],
      },
    ],
  },
];

export const NAV_CTA = { label: "Get a free estimate", href: "/contact" };
export const NAV_PHONE = { display: "+1 325 202 4074", href: "tel:+13252024074" };

/** True when `pathname` is `href` or a page below it. */
export function isPathActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function isGroupActive(pathname: string, group: NavGroup): boolean {
  if (group.activePrefixes?.some((p) => isPathActive(pathname, p))) return true;
  if (isPathActive(pathname, group.overview.href)) return true;
  return group.columns.some((c) => c.links.some((l) => isPathActive(pathname, l.href)));
}
