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
        description: "Sites, apps and platforms.",
        links: [
          { label: "Web development services", href: "/web-development-services", description: "End-to-end website builds" },
          { label: "Custom web development", href: "/custom-web-development", description: "Built around how your business works" },
          { label: "Web application development", href: "/web-application-development", description: "Browser-based apps and portals" },
          { label: "SaaS development", href: "/saas-development", description: "Subscription products, end to end" },
          { label: "Enterprise web development", href: "/enterprise-web-development", description: "Large, secure, integrated sites" },
          { label: "Full-stack development", href: "/full-stack-development", description: "Front end, back end and data" },
          { label: "API development", href: "/api-development", description: "Connect your systems and apps" },
        ],
      },
      {
        heading: "eCommerce",
        description: "Online stores that convert.",
        links: [
          { label: "eCommerce development", href: "/ecommerce-development", description: "Online stores built to sell" },
          { label: "Shopify development", href: "/shopify-development", description: "Custom Shopify stores and themes" },
          { label: "Shopify Plus development", href: "/shopify-plus-development", description: "For high-volume Shopify brands" },
          { label: "WooCommerce development", href: "/woocommerce-development", description: "Online stores on WordPress" },
          { label: "Magento development", href: "/magento-development", description: "Adobe Commerce builds and upgrades" },
          { label: "Headless commerce", href: "/headless-commerce-development", description: "Fast storefronts on any back end" },
        ],
      },
      {
        heading: "Design & CMS",
        description: "UI/UX, redesigns and CMS.",
        links: [
          { label: "Web design (UI/UX)", href: "/web-design-services", description: "Interfaces people enjoy using" },
          { label: "Website redesign", href: "/website-redesign-services", description: "Refresh and rebuild an existing site" },
          { label: "WordPress development", href: "/wordpress-development", description: "Custom themes and plugins" },
          { label: "CMS development", href: "/cms-development", description: "Content your team can edit" },
        ],
      },
      {
        heading: "AI, speed & support",
        description: "AI, performance and upkeep.",
        links: [
          { label: "AI web development", href: "/ai-web-development", description: "AI features inside your site" },
          { label: "AI chatbot development", href: "/ai-chatbot-development", description: "Chatbots that answer customers" },
          { label: "Website speed optimization", href: "/website-speed-optimization", description: "Faster pages and Core Web Vitals" },
          { label: "Website maintenance & support", href: "/website-maintenance-services", description: "Updates, fixes and monitoring" },
        ],
      },
      {
        heading: "Technologies",
        description: "The stacks we build with.",
        links: [
          { label: "React development", href: "/technologies/react-development", description: "Interactive interfaces in React" },
          { label: "Next.js development", href: "/technologies/nextjs-development", description: "Fast, search-friendly React sites" },
          { label: "Node.js development", href: "/technologies/nodejs-development", description: "Back ends and APIs in Node" },
          { label: "MERN stack development", href: "/technologies/mern-stack-development", description: "MongoDB, Express, React and Node" },
          { label: "Laravel development", href: "/technologies/laravel-application-development", description: "PHP applications on Laravel" },
          { label: "Django development", href: "/technologies/django-application-development", description: "Python applications on Django" },
          { label: "All technologies", href: "/technologies", description: "Every stack we work with" },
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
          { label: "Healthcare", href: "/industries/healthcare-web-development", description: "Sites and portals for care providers" },
          { label: "Dental practices", href: "/industries/dental-web-development", description: "Websites for dental clinics and groups" },
          { label: "Law firms", href: "/industries/law-firm-web-development", description: "Websites for law practices" },
          { label: "Fintech & financial services", href: "/industries/fintech-web-development", description: "Platforms for financial services" },
          { label: "SaaS & tech", href: "/industries/saas-web-development", description: "Marketing sites and web apps for SaaS" },
          { label: "eCommerce & retail", href: "/industries/ecommerce-web-development", description: "Online stores and retail sites" },
          { label: "Real estate", href: "/industries/real-estate-web-development", description: "Sites for agencies and property firms" },
          { label: "Construction", href: "/industries/construction-web-development", description: "Websites for builders and contractors" },
          { label: "Manufacturing", href: "/industries/manufacturing-web-development", description: "Sites for manufacturers and suppliers" },
          { label: "Hospitality", href: "/industries/hospitality-web-development", description: "Websites for hotels and restaurants" },
          { label: "Education", href: "/industries/education-web-development", description: "Sites for schools and course providers" },
          { label: "Nonprofits", href: "/industries/nonprofit-web-development", description: "Websites for charities and nonprofits" },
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
            description: "For a UK institutional landlord",
          },
          {
            label: "FinTech wealth platform",
            href: "/case-studies/fintech-wealth-management-platform",
            description: "For a UK discretionary investment manager",
          },
          {
            label: "Housing allocations platform",
            href: "/case-studies/govtech-housing-allocations-platform",
            description: "For a UK district council",
          },
          {
            label: "Frailty assessment tool",
            href: "/case-studies/healthtech-frailty-assessment-tool",
            description: "An NHS tool for a community trust",
          },
          {
            label: "Fashion marketplace",
            href: "/case-studies/ecommerce-fashion-marketplace-platform",
            description: "For a UK multi-brand retailer",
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
