// Content for the /services hub page (the parent of every service page).
//
// Rules for editing this file:
// - Every href must be an existing, indexable route. Service pages live at
//   /<slug> (see data/services.ts); technology pages at /technologies/<slug>.
// - Claims must be backed by the site itself: the service pages, the
//   published case studies (data/case-studies.ts) or the about page.
//   No invented clients, ratings, metrics or prices.
// - Keyword ownership: /web-development-services owns the exact phrase
//   "web development services". This hub targets the broader catalog intent
//   ("website and web development services in the USA", "web development
//   company USA") and hands each visitor to the page that owns their query.
//   Contextual anchors to child pages are descriptive and never reuse the
//   child's exact primary keyword as the only anchor text.

/** Plain text with optional inline links: strings render as text, objects as links. */
export type RichText = (string | { text: string; href: string })[];

export type PillarService = {
  title: string;
  href: string;
  /** What the service is, in plain language. */
  description: string;
  /** Who it is for / the business outcome. */
  bestFor: string;
};

export type PillarServiceGroup = {
  id: string;
  /** Short label for the jump navigation. */
  navLabel: string;
  /** Section H2. */
  title: string;
  intro: RichText;
  problems: string[];
  outcomes: string[];
  services: PillarService[];
  /** Decision-support guides (comparisons, cost guides, articles). */
  guides?: { title: string; href: string }[];
};

export const SERVICES_PILLAR_META = {
  title: "Website & Web Development Services in the USA",
  description:
    "Custom websites, web apps, ecommerce, SaaS, UI/UX design, AI and API development for US businesses. Explore Clickmasters' web development services.",
  /** Page name used in the CollectionPage schema and breadcrumb. */
  name: "Website and Web Development Services",
  ogImage: "/services/serviceshero.webp",
};

export const HERO = {
  eyebrow: "Services for US businesses",
  h1: "Website and Web Development Services for Growing US Businesses",
  lede: "ClickMasters plans, designs, builds and supports websites, web applications, SaaS products and online stores for US companies, with one team from the first call to long after launch.",
};

export const INTRO = {
  title: "How Our Web Development Services Help Businesses Grow",
  paragraphs: [
    "Most growing companies end up juggling a designer, a developer, a hosting provider and someone for fixes. Each handoff costs time and money. We cover strategy, design, development, launch and ongoing support in one team, so the people who planned your site are the ones who keep it running.",
    "We work with startups launching a first product, service businesses that need more leads, retailers selling online and larger organizations replacing old systems. What they have in common: they need a website that does a job for the business, not one that just sits online. We start from that job, then choose the platform and stack that fits it.",
  ],
  benefits: [
    "More qualified leads and sales",
    "Faster pages and better search visibility",
    "Less manual work through integrations",
    "A site your team can update",
  ],
};

export const SERVICE_GROUPS: PillarServiceGroup[] = [
  {
    id: "core-web-development",
    navLabel: "Websites, web apps & SaaS",
    title: "Core Web Development: Custom Websites, Web Apps and SaaS Platforms",
    intro: [
      "From a company website to software your customers log in to. Our ",
      { text: "professional web development services", href: "/web-development-services" },
      " cover planning, front-end and back-end engineering, integrations, testing and launch, delivered by one team so nothing falls between vendors.",
    ],
    problems: [
      "A site that looks fine but doesn't bring in leads or sales",
      "Templates and page builders that can't handle the workflow you need",
      "Spreadsheets and disconnected tools doing the work of real software",
    ],
    outcomes: [
      "A site or app built around your goals, not a theme's limits",
      "Clean, documented code your team or ours can extend",
      "Technical SEO, speed and security included in the standard scope",
    ],
    services: [
      {
        title: "Web development services",
        href: "/web-development-services",
        description:
          "Complete website builds: site structure, responsive front end, CMS setup, technical SEO foundations, hosting and launch, handled by one team.",
        bestFor: "Businesses launching a new site or replacing one that no longer brings in leads.",
      },
      {
        title: "Custom web development",
        href: "/custom-web-development",
        description:
          "Sites and features written for your requirements instead of bent around a template or page builder.",
        bestFor: "Unusual workflows, integrations or design systems that off-the-shelf themes can't support.",
      },
      {
        title: "Web application development",
        href: "/web-application-development",
        description:
          "Browser-based software such as client portals, dashboards, booking tools and internal systems, built around how your team works.",
        bestFor: "Replacing spreadsheets, paper forms and disconnected tools.",
      },
      {
        title: "SaaS development",
        href: "/saas-development",
        description:
          "Subscription software products, from a focused MVP to a multi-tenant platform with user roles, billing and an admin back office.",
        bestFor: "Startups and companies turning a service or internal tool into a product.",
      },
      {
        title: "Enterprise web development",
        href: "/enterprise-web-development",
        description:
          "Large, integrated platforms with role-based access, audit trails and connections to the systems an organization already runs.",
        bestFor: "Organizations with security reviews, compliance rules and many stakeholders.",
      },
      {
        title: "Full-stack development",
        href: "/full-stack-development",
        description:
          "Front end, back end, database and deployment covered by the same team, so nothing falls between vendors.",
        bestFor: "Product work that needs engineering depth, not just pages.",
      },
    ],
    guides: [
      { title: "Custom vs. template website", href: "/compare/custom-vs-template-website" },
      { title: "Web development cost guide", href: "/costs/web-development-cost" },
      { title: "Website vs. web application", href: "/faqs/website-vs-web-application" },
    ],
  },
  {
    id: "ecommerce",
    navLabel: "Ecommerce",
    title: "Ecommerce Development on Shopify, WooCommerce, Magento and Headless Stacks",
    intro: [
      "Online stores on the platform that fits your catalog, order volume and team. Our ",
      { text: "ecommerce website development", href: "/ecommerce-development" },
      " work starts with platform selection, then covers catalog structure, checkout, payments, shipping, tax and the integrations behind them.",
    ],
    problems: [
      "Checkout drop-off and slow product pages",
      "A platform the business has outgrown, or one that's too heavy for it",
      "Orders, stock and customer data re-keyed between systems",
    ],
    outcomes: [
      "A platform recommendation based on your catalog and growth plans",
      "A store your team can run day to day without a developer",
      "Payments, shipping, ERP and marketing tools connected",
    ],
    services: [
      {
        title: "Ecommerce development",
        href: "/ecommerce-development",
        description:
          "Platform selection, catalog structure, checkout, payments, shipping and tax set-up for a store built to convert.",
        bestFor: "Retailers starting online or outgrowing their current store.",
      },
      {
        title: "Shopify development",
        href: "/shopify-development",
        description:
          "Custom Shopify themes, app integrations and store optimization for brands that want Shopify's reliability with a store that looks like their own.",
        bestFor: "Direct-to-consumer brands that want to launch quickly and manage the store themselves.",
      },
      {
        title: "Shopify Plus development",
        href: "/shopify-plus-development",
        description:
          "Checkout customization, B2B wholesale and automation for high-volume stores on Shopify's enterprise plan.",
        bestFor: "Brands already on Shopify that need more control as orders grow.",
      },
      {
        title: "WooCommerce development",
        href: "/woocommerce-development",
        description:
          "Online stores built on WordPress, so products, content and blog live in one system you control.",
        bestFor: "Businesses already on WordPress or selling alongside a lot of content.",
      },
      {
        title: "Magento development",
        href: "/magento-development",
        description:
          "Custom builds, migrations and performance work on Magento and Adobe Commerce for large, complex catalogs.",
        bestFor: "High-volume stores with complex pricing, multiple storefronts or B2B rules.",
      },
      {
        title: "Headless commerce development",
        href: "/headless-commerce-development",
        description:
          "A fast custom storefront decoupled from the commerce back end, so design and speed aren't limited by a theme.",
        bestFor: "Brands where storefront performance and design flexibility drive revenue.",
      },
    ],
    guides: [
      { title: "Shopify vs. WooCommerce", href: "/compare/shopify-vs-woocommerce" },
      { title: "Shopify vs. Magento", href: "/compare/shopify-vs-magento" },
      { title: "Headless vs. traditional commerce", href: "/compare/headless-vs-traditional-commerce" },
    ],
  },
  {
    id: "design-and-cms",
    navLabel: "Design, UI/UX & CMS",
    title: "Web Design, UI/UX and CMS Development That Visitors Can Actually Use",
    intro: [
      "How the site looks, reads and gets updated. Our ",
      { text: "UI/UX web design services", href: "/web-design-services" },
      " make it easy for visitors to find what they came for and act on it, and the content management behind them lets your team publish without a developer.",
    ],
    problems: [
      "A dated design that undermines trust in the business",
      "Visitors who can't find pricing, services or the next step",
      "Every content change waiting on a developer",
    ],
    outcomes: [
      "Responsive layouts designed and tested on real devices",
      "Clear page structure and calls to action",
      "An editor set up around who updates what",
    ],
    services: [
      {
        title: "Web design (UI/UX)",
        href: "/web-design-services",
        description:
          "User research, information architecture, wireframes and interface design that make a site easy to use and easy to act on.",
        bestFor: "Companies whose site looks dated or confuses visitors.",
      },
      {
        title: "Website redesign",
        href: "/website-redesign-services",
        description:
          "Modernizing an existing site for speed, usability and conversions, with redirects and content mapping planned so search rankings carry over.",
        bestFor: "Sites that work but underperform, or no longer match the business.",
      },
      {
        title: "WordPress development",
        href: "/wordpress-development",
        description:
          "Custom WordPress themes and plugins that stay fast and secure, without the bloat of stacked page-builder plugins.",
        bestFor: "Marketing teams that publish often and want a familiar editor.",
      },
      {
        title: "CMS development",
        href: "/cms-development",
        description:
          "Content management set-ups, from headless CMS to custom admin panels, shaped around who edits what.",
        bestFor: "Organizations with several editors, approval steps or content in many places.",
      },
    ],
    guides: [
      { title: "Webflow vs. WordPress", href: "/compare/webflow-vs-wordpress" },
      { title: "Web design cost guide", href: "/costs/web-design-cost" },
    ],
  },
  {
    id: "ai",
    navLabel: "AI solutions",
    title: "AI-Powered Web Solutions Built for Practical Business Use",
    intro: [
      "Practical AI features that save time for your customers or your team, added where they solve a real problem. Our ",
      { text: "AI web development", href: "/ai-web-development" },
      " work covers personalization, smarter search, chat assistants and business process automation inside the website or web app you already run.",
    ],
    problems: [
      "The same customer questions answered by hand every day",
      "Large catalogs or content libraries that are hard to search",
      "Repetitive back-office steps that slow the team down",
    ],
    outcomes: [
      "AI features scoped to a measurable task, not added for show",
      "Answers grounded in your own content, with hand-off to your team",
      "Automation connected to the tools you already use",
    ],
    services: [
      {
        title: "AI web development",
        href: "/ai-web-development",
        description:
          "AI features such as personalization, smarter on-site search and workflow automation built into your website or web app.",
        bestFor: "Sites with large catalogs or content libraries, or repetitive manual work behind them.",
      },
      {
        title: "AI chatbot development",
        href: "/ai-chatbot-development",
        description:
          "Custom chatbots trained on your own content that answer questions, qualify leads and hand off to your team.",
        bestFor: "Businesses answering the same customer questions every day.",
      },
    ],
    guides: [{ title: "Can AI build a website?", href: "/faqs/can-ai-build-a-website" }],
  },
  {
    id: "api-and-integrations",
    navLabel: "APIs & integrations",
    title: "API Development and Third-Party Integrations That Connect Your Systems",
    intro: [
      "Your website rarely works alone. We provide ",
      { text: "custom API development and integration", href: "/api-development" },
      " so your site or app can exchange data securely with CRMs, ERPs, payment providers, marketing platforms and your own internal systems.",
    ],
    problems: [
      "Leads, orders or bookings copied between systems by hand",
      "A missing integration blocking a new feature or product",
      "Fragile connections that break when a vendor changes its API",
    ],
    outcomes: [
      "Documented REST or GraphQL APIs with authentication and rate limits",
      "Payment, CRM and third-party integrations that are monitored",
      "Data that stays consistent across your tools",
    ],
    services: [
      {
        title: "API development and integration",
        href: "/api-development",
        description:
          "Secure APIs and integrations that let your website exchange data with CRMs, ERPs, payment providers and other platforms.",
        bestFor: "Teams re-keying data between systems or blocked by a missing integration.",
      },
    ],
  },
  {
    id: "performance-and-support",
    navLabel: "Performance & support",
    title: "Website Performance, Maintenance and Long-Term Support",
    intro: [
      "A website keeps needing work after launch. Our ",
      { text: "website maintenance and support", href: "/website-maintenance-services" },
      " plans and performance work keep it fast, secure and up to date, so problems are caught before customers see them.",
    ],
    problems: [
      "Slow mobile pages and failing Core Web Vitals",
      "Out-of-date plugins, frameworks and security patches",
      "No one to call when something breaks",
    ],
    outcomes: [
      "Speed improvements measured against Core Web Vitals",
      "Updates, backups and security monitoring on a schedule",
      "A team that already knows your site when you need changes",
    ],
    services: [
      {
        title: "Website speed optimization",
        href: "/website-speed-optimization",
        description:
          "Diagnosing and fixing slow pages, measured against Google's Core Web Vitals, to improve rankings and conversions.",
        bestFor: "Sites with slow mobile load times or failing Core Web Vitals.",
      },
      {
        title: "Website maintenance and support",
        href: "/website-maintenance-services",
        description:
          "Updates, security monitoring, backups and fixes on a monthly plan, so problems are caught before customers see them.",
        bestFor: "Businesses without an in-house developer.",
      },
    ],
    guides: [
      { title: "Core Web Vitals guide", href: "/blogs/core-web-vitals-guide" },
      { title: "Do I need to maintain my website?", href: "/faqs/do-i-need-to-maintain-my-website" },
    ],
  },
];

/** Every service URL on the hub, in page order (used for the ItemList schema). */
export const ALL_PILLAR_SERVICES = SERVICE_GROUPS.flatMap((g) => g.services);

/** Stack groups: everything here also appears on the homepage technology section. */
export const TECH_STACK = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Vue.js", "Angular", "Svelte", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Laravel (PHP)", "Django (Python)", "REST APIs", "GraphQL"],
  },
  {
    title: "Data",
    items: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    title: "Infrastructure",
    items: ["AWS", "Docker", "Kubernetes", "CI/CD pipelines", "Staging environments"],
  },
];

export const TECHNOLOGIES = [
  { title: "React", href: "/technologies/react-development", note: "Interactive interfaces and web apps" },
  { title: "Next.js", href: "/technologies/nextjs-development", note: "Fast, SEO-friendly React sites and storefronts" },
  { title: "Node.js", href: "/technologies/nodejs-development", note: "APIs, real-time features and back ends" },
  { title: "MERN stack", href: "/technologies/mern-stack-development", note: "MongoDB, Express, React and Node.js together" },
  { title: "Laravel", href: "/technologies/laravel-application-development", note: "PHP web applications and admin systems" },
  { title: "Django", href: "/technologies/django-application-development", note: "Python web applications and data-heavy back ends" },
];

/** Platforms with their own service page above. */
export const PLATFORMS = [
  { title: "Shopify and Shopify Plus", href: "/shopify-development" },
  { title: "WooCommerce", href: "/woocommerce-development" },
  { title: "Magento / Adobe Commerce", href: "/magento-development" },
  { title: "WordPress", href: "/wordpress-development" },
];

/**
 * Why choose us: each point restates something the site already commits to
 * (services FAQ, about page values, the published case studies).
 */
export const WHY_POINTS = [
  {
    title: "One team from plan to support",
    body: "Strategy, design, development, launch and maintenance sit with the same team, so you don't coordinate separate agencies or re-explain the project at each stage.",
  },
  {
    title: "Recommendations that fit you, not us",
    body: "We work across WordPress, Shopify, Magento and custom stacks, so we can recommend the option that fits your budget and goals rather than the one we always sell.",
  },
  {
    title: "Speed, security and SEO in every build",
    body: "Page speed, security basics and search-friendly structure are part of the standard scope, not paid extras.",
  },
  {
    title: "Tested before it goes live",
    body: "Every release is checked across devices and browsers, for performance and for accessibility, including people using assistive technology.",
  },
  {
    title: "Clear communication in US hours",
    body: "You get a single point of contact, available during US business hours, and honest answers about scope and trade-offs early, not surprises later.",
  },
  {
    title: "Experience with regulated platforms",
    body: "Our published case studies include platforms built under UK GDPR, NHS and financial-services requirements, where security and audit trails were part of the brief.",
  },
];

export const PROCESS_STEPS = [
  {
    title: "Discovery",
    body: "We learn your goals, customers, competitors and constraints, review what you have today and agree what success looks like.",
    receive: "A summary of goals, users and success measures",
  },
  {
    title: "Planning",
    body: "We turn that into a scope: pages or features, platform and integrations, timeline and a fixed estimate you can budget against.",
    receive: "A written scope, timeline and fixed estimate",
  },
  {
    title: "Design",
    body: "Site structure, wireframes and visual design, reviewed with you before code is written, so changes are cheap.",
    receive: "Approved sitemap, wireframes and visual designs",
  },
  {
    title: "Development",
    body: "We build in stages you can review on a staging site, using the stack agreed in planning, with content, SEO foundations and integrations included.",
    receive: "Working builds on a staging site at each milestone",
  },
  {
    title: "Testing",
    body: "Cross-device and browser testing, speed checks, accessibility review and form and integration tests before anything goes live.",
    receive: "A tested release candidate and a launch checklist",
  },
  {
    title: "Launch and support",
    body: "A planned launch with redirects and analytics in place, close monitoring in the first days, then optional ongoing maintenance.",
    receive: "A live site, handover documentation and a support option",
  },
];

/** Six featured industries; the rest are listed as links below them. */
export const FEATURED_INDUSTRIES = [
  {
    title: "Healthcare web development",
    href: "/industries/healthcare-web-development",
    body: "Patient-facing sites and portals where privacy, accessibility and clear booking paths come first.",
  },
  {
    title: "Fintech web development",
    href: "/industries/fintech-web-development",
    body: "Client portals and dashboards with strong authentication, audit trails and real-time data.",
  },
  {
    title: "Ecommerce web development",
    href: "/industries/ecommerce-web-development",
    body: "Stores built for fast product pages, a smooth checkout and connected inventory and fulfillment.",
  },
  {
    title: "SaaS web development",
    href: "/industries/saas-web-development",
    body: "Marketing sites that convert trials, plus the product, billing and admin behind them.",
  },
  {
    title: "Real estate web development",
    href: "/industries/real-estate-web-development",
    body: "Listing search, property and tenant portals, and integrations with listing and CRM data.",
  },
  {
    title: "Law firm web development",
    href: "/industries/law-firm-web-development",
    body: "Practice-area pages, attorney profiles and intake forms built to earn trust and generate consultations.",
  },
];

export const TECHNICAL_CAPABILITIES = [
  {
    title: "Responsive front-end engineering",
    body: "Component-based interfaces in React and Next.js that work from a 320 px phone to a wide desktop, with accessible markup underneath.",
  },
  {
    title: "Scalable back-end architecture",
    body: "APIs, databases and background jobs designed for growth, including multi-tenant structures for SaaS products.",
  },
  {
    title: "Integrations and data flows",
    body: "Payment gateways, CRMs, ERPs, marketing tools and internal systems connected through documented APIs.",
  },
  {
    title: "Content management",
    body: "Traditional and headless CMS set-ups with roles, previews and approval steps that match how your team publishes.",
  },
  {
    title: "Security engineering",
    body: "Authentication, role-based access, input validation, encrypted connections and dependency updates built into the codebase.",
  },
  {
    title: "Search-ready structure",
    body: "Crawlable navigation, metadata, structured data, sitemaps and redirect plans, so search engines can understand every page.",
  },
];

export const QUALITY_PRACTICES = [
  {
    title: "Performance budgets",
    body: "Pages are checked against Core Web Vitals during development, not only after launch.",
  },
  {
    title: "Accessibility",
    body: "We build against WCAG 2.1 AA practices: semantic HTML, keyboard access, contrast and screen-reader testing.",
  },
  {
    title: "Cross-device testing",
    body: "Layouts and forms are tested on current browsers and on real phone, tablet and desktop sizes.",
  },
  {
    title: "Code review",
    body: "Changes are reviewed before they're merged, so knowledge and quality don't depend on one developer.",
  },
  {
    title: "Staging and CI/CD",
    body: "Every change goes through a staging environment and an automated build before it reaches the live site.",
  },
  {
    title: "Security basics",
    body: "HTTPS, least-privilege access, secure form handling and timely framework and plugin updates.",
  },
  {
    title: "Scalability planning",
    body: "Hosting, caching and database choices are sized for expected traffic, with room to grow.",
  },
  {
    title: "Documentation and handover",
    body: "You receive access to your code, hosting and accounts, with documentation your team can use.",
  },
];

export const ENGAGEMENT_MODELS = [
  {
    title: "Fixed-price projects",
    body: "Most builds are scoped up front and quoted at a fixed price, so you know the cost before work starts. All five of our published case studies were delivered this way.",
  },
  {
    title: "Ongoing maintenance and support",
    body: "After launch, a monthly plan covers updates, security, backups, fixes and small improvements, sized to how complex the site is.",
  },
  {
    title: "Free consultation and estimate",
    body: "Not sure which service you need? Tell us about the project and we'll recommend an approach and send a free estimate.",
  },
];

export const PILLAR_FAQS: { q: string; a: RichText }[] = [
  {
    q: "What's the difference between web design and web development?",
    a: [
      "Web design decides how a site looks and how people move through it: layout, visual style, navigation and user experience. Web development turns that design into a working website or application: the code, content management, integrations, hosting and performance. Most projects need both, which is why we handle them in one team.",
    ],
  },
  {
    q: "Which web development service does my business need?",
    a: [
      "It depends on what the site has to do. A business that mainly needs leads usually starts with a website build on WordPress or a custom stack. A business selling products needs ecommerce development on Shopify, WooCommerce or Magento. Software your customers log in to is a web application or SaaS build. If you're unsure, a free consultation is the quickest way to find out.",
    ],
  },
  {
    q: "Should I choose a custom website or a template?",
    a: [
      "A template is quicker and cheaper to launch but limits design, features and performance. A custom build costs more up front and fits your workflow exactly. Our ",
      { text: "custom vs. template website comparison", href: "/compare/custom-vs-template-website" },
      " walks through the trade-offs.",
    ],
  },
  {
    q: "How much do web design and development services cost?",
    a: [
      "Cost depends on the number of pages or features, the platform, integrations and how much custom design is involved. A simple business website costs far less than a custom web application or a large online store. We quote a fixed price once the scope is clear, and our ",
      { text: "web development cost guide", href: "/costs/web-development-cost" },
      " explains typical US market ranges and what drives them.",
    ],
  },
  {
    q: "How long does a web development project take?",
    a: [
      "It depends on scope: a focused business website takes far less time than a web application with integrations. We give you a timeline with milestones in the written scope before work starts. See ",
      { text: "how long it takes to build a website", href: "/faqs/how-long-to-build-a-website" },
      " for the factors that affect it.",
    ],
  },
  {
    q: "Can you build web applications and SaaS products, not just websites?",
    a: [
      "Yes. We build client portals, dashboards and internal tools through our ",
      { text: "web application development", href: "/web-application-development" },
      " service, and subscription products from MVP to multi-tenant platform through ",
      { text: "SaaS development", href: "/saas-development" },
      ".",
    ],
  },
  {
    q: "Which technologies do you use?",
    a: [
      "We choose the stack for the project: commonly React and Next.js on the front end, Node.js, Laravel or Django on the back end, PostgreSQL or MongoDB for data, and Shopify, WooCommerce, Magento or WordPress where a platform fits better. See our ",
      { text: "technology stack overview", href: "/technologies" },
      ".",
    ],
  },
  {
    q: "Do you work with small businesses or only large companies?",
    a: [
      "Both. We work with startups building their first website and with larger organizations that need complex platforms and system integrations.",
    ],
  },
  {
    q: "Can you improve my existing website instead of rebuilding it?",
    a: [
      "Yes. Much of our work is redesigning, speeding up or maintaining sites that already exist. If a rebuild isn't needed, we'll say so.",
    ],
  },
  {
    q: "Is SEO included in your web development services?",
    a: [
      "Technical SEO foundations are part of every build: clean site structure, fast pages, mobile-friendly layouts, metadata, structured data and redirects when URLs change. Ongoing content and link building are separate from development, and no developer can guarantee rankings.",
    ],
  },
  {
    q: "Do you provide support after launch?",
    a: [
      "Yes. Maintenance and support plans cover updates, security checks, backups and technical help so the site keeps running smoothly after launch.",
    ],
  },
  {
    q: "How do I get started?",
    a: [
      "Tell us about your project through our ",
      { text: "contact form", href: "/contact" },
      " or by phone. We work with businesses across the United States during US business hours, and we'll reply with a recommended approach and a free estimate.",
    ],
  },
];
