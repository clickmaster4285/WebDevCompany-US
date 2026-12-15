// Content for the /web-development-services pillar page.
//
// Rules for editing this file:
// - This page owns the exact phrase "web development services". The /services
//   hub targets the broader catalog intent; child pages own their own terms
//   (custom, enterprise, web application, full-stack, API, WordPress,
//   redesign). Link to them with descriptive anchors, and never use the exact
//   phrase "web development services" as the anchor of a link to another page.
// - No prices, timelines, ratings or statistics that the site can't back up.
//   Cost figures live in /costs/web-development-cost; case-study results are
//   read from data/case-studies.ts, never retyped here.
// - Every href must be an existing, indexable route.
import type { RichText } from "@/data/services-pillar";

export const WDS_PATH = "/web-development-services";

export const WDS_META = {
  title: "Web Development Services for US Businesses",
  description:
    "Professional web development services for US businesses: custom websites, web apps, APIs, WordPress and redesigns, built to be fast, secure and scalable.",
  name: "Web Development Services",
  ogImage: "/services/serviceshero.webp",
};

export const WDS_HERO = {
  eyebrow: "Web development for US businesses",
  h1: "Professional Web Development Services Built for Business Growth",
  lede: "We plan, design and engineer websites and web applications around what your business needs them to do: win leads, sell products, serve customers or run operations. Strategy, design and development stay in-house, with one team from discovery to launch and support.",
  /** "What every build includes" panel (text, no stock imagery). */
  includes: [
    "Responsive, mobile-first front end",
    "Secure, scalable back end and hosting",
    "Technical SEO foundations",
    "Core Web Vitals performance checks",
    "Accessibility testing",
    "Analytics and conversion tracking",
    "Documentation and code you own",
  ],
};

export const WDS_DEFINITION = {
  title: "What Professional Web Development Services Include",
  paragraphs: [
    "Web development is the work of turning a design and a set of business requirements into a website or application that runs reliably in the browser. It covers the front end people see and use, the back end that stores data and runs business logic, the integrations that connect your site to other systems, and the hosting, security and performance work that keeps it all available.",
    "Our website development services start from goals, then choose the stack. A lead-generation site, a customer portal and a data-heavy internal tool need different architecture, and the right choice saves money over the life of the site.",
  ],
  scope: [
    { title: "Front-end development", body: "Responsive, accessible interfaces built from reusable components." },
    { title: "Back-end development", body: "Databases, business logic, authentication and admin tools." },
    { title: "Integrations", body: "CRMs, payment providers, ERPs, marketing tools and APIs." },
    { title: "Content management", body: "A CMS set up so your team can publish without a developer." },
    { title: "Hosting and deployment", body: "Staging, automated deployments, backups and monitoring." },
    { title: "Performance, security and SEO", body: "Built in from the start rather than added after launch." },
  ],
};

/** Template-based vs. custom web development comparison table. */
export const TEMPLATE_VS_CUSTOM = {
  title: "Template-based vs. custom web development",
  intro: [
    "Not every business needs a fully custom build. The table shows where each approach fits; our ",
    { text: "custom vs. template website comparison", href: "/compare/custom-vs-template-website" },
    " covers the decision in more depth.",
  ] as RichText,
  rows: [
    { factor: "Time to launch", template: "Faster: design and features largely exist", custom: "Longer: everything is designed and built for you" },
    { factor: "Up-front cost", template: "Lower", custom: "Higher" },
    { factor: "Design", template: "Limited by the theme", custom: "Built around your brand and users" },
    { factor: "Features and workflows", template: "What the theme and plugins support", custom: "Whatever the business requires" },
    { factor: "Performance", template: "Often slowed by unused code and plugins", custom: "Only the code the site needs" },
    { factor: "Integrations", template: "Depend on available plugins", custom: "Built to your systems and APIs" },
    { factor: "Best for", template: "Simple sites with standard needs and tight budgets", custom: "Growing businesses with specific workflows, integrations or scale" },
  ],
};

export type Capability = {
  id: string;
  title: string;
  body: RichText;
  points: string[];
};

/** Seven capabilities, each linking to its child service page with a distinct anchor. */
export const CAPABILITIES: Capability[] = [
  {
    id: "custom",
    title: "Custom Web Development",
    body: [
      "When a template can't support how you sell or operate, we build ",
      { text: "custom websites tailored to your business", href: "/custom-web-development" },
      ": layouts, features and integrations written for your requirements, with no page-builder bloat.",
    ],
    points: ["Bespoke design systems and components", "Custom features and user flows", "Clean code your team can extend"],
  },
  {
    id: "enterprise",
    title: "Enterprise Web Development",
    body: [
      "For larger organizations, our ",
      { text: "enterprise web development projects", href: "/enterprise-web-development" },
      " add role-based access, audit trails, single sign-on and connections to the systems you already run, with the documentation security and compliance reviews expect.",
    ],
    points: ["Role-based access and SSO", "Integration with ERP, CRM and identity systems", "Governance for multi-team delivery"],
  },
  {
    id: "web-applications",
    title: "Web Application Development",
    body: [
      "Client portals, dashboards, booking systems and internal tools. Our ",
      { text: "custom web application development", href: "/web-application-development" },
      " replaces spreadsheets and disconnected tools with software built around how your team works.",
    ],
    points: ["Customer and partner portals", "Dashboards and reporting", "Workflow automation"],
  },
  {
    id: "full-stack",
    title: "Full-Stack Development",
    body: [
      "Front end, back end, database and deployment handled by one team. Our ",
      { text: "full-stack development services", href: "/full-stack-development" },
      " mean no gaps between vendors and one point of accountability for the whole system.",
    ],
    points: ["React and Next.js front ends", "Node.js, Laravel or Django back ends", "PostgreSQL or MongoDB data layers"],
  },
  {
    id: "api",
    title: "API Development and Integrations",
    body: [
      "Your website should share data with the rest of your business. We handle ",
      { text: "API development and system integration", href: "/api-development" },
      " for CRMs, payment gateways, ERPs, marketing platforms and your own services.",
    ],
    points: ["REST and, where it makes sense, GraphQL APIs", "Payment, CRM and ERP integrations", "Authentication, rate limits and monitoring"],
  },
  {
    id: "wordpress",
    title: "WordPress Development",
    body: [
      "For marketing teams that publish often, ",
      { text: "custom WordPress development", href: "/wordpress-development" },
      " gives a familiar editor on top of a fast, secure theme, without stacking page-builder plugins.",
    ],
    points: ["Custom themes and blocks", "Lean, maintained plugins", "Editor roles and workflows"],
  },
  {
    id: "redesign",
    title: "Website Redesign and Migration",
    body: [
      "Modernizing a site shouldn't cost you the traffic you've earned. Our ",
      { text: "website redesign and migration services", href: "/website-redesign-services" },
      " plan the URL inventory, 301 redirect mapping and content migration before anything goes live.",
    ],
    points: ["URL inventory and 301 redirect mapping", "Content and data migration", "Post-launch search monitoring"],
  },
];

export const SOLUTIONS = {
  title: "Web Development Solutions for Different Business Needs",
  intro: "The right build depends on what the website has to do. These are the most common project types we deliver.",
  items: [
    {
      title: "Business websites",
      body: [
        "Lead-generating sites for service businesses, with clear service pages, fast load times and forms that reach the right person. Often built as ",
        { text: "custom builds", href: "/custom-web-development" },
        " or on WordPress.",
      ] as RichText,
    },
    {
      title: "Marketing and content sites",
      body: [
        "Sites your marketing team updates every week, built on ",
        { text: "WordPress", href: "/wordpress-development" },
        " or a headless CMS with sensible editor roles.",
      ] as RichText,
    },
    {
      title: "Customer portals",
      body: [
        "Secure logins where customers view accounts, documents, orders or bookings, delivered as ",
        { text: "web applications", href: "/web-application-development" },
        ".",
      ] as RichText,
    },
    {
      title: "Internal tools and dashboards",
      body: [
        "Software that replaces spreadsheets and manual steps for your team, from simple admin panels to reporting dashboards.",
      ] as RichText,
    },
    {
      title: "SaaS products",
      body: [
        "Subscription products with multi-tenant architecture, billing and admin. See our ",
        { text: "SaaS development", href: "/saas-development" },
        " service.",
      ] as RichText,
    },
    {
      title: "Ecommerce stores",
      body: [
        "Online stores on Shopify, WooCommerce, Magento or headless stacks, delivered by our ",
        { text: "ecommerce development team", href: "/ecommerce-development" },
        ".",
      ] as RichText,
    },
    {
      title: "Enterprise platforms",
      body: [
        "Integrated platforms with SSO, audit trails and compliance requirements, covered by our ",
        { text: "enterprise practice", href: "/enterprise-web-development" },
        ".",
      ] as RichText,
    },
    {
      title: "Website rebuilds",
      body: [
        "Replacing an outdated or slow site while protecting rankings, with redirects and content mapped up front.",
      ] as RichText,
    },
  ],
};

export const WDS_PROCESS = {
  title: "Our Web Development Process",
  steps: [
    {
      title: "Discovery & Strategy",
      body: "We learn your business, audience and competitors, then map out site structure, features and technical requirements.",
      receive: "A written scope, recommended stack and a fixed estimate",
    },
    {
      title: "Design",
      body: "Wireframes and visual design built around usability and conversion, reviewed with you before code is written.",
      receive: "Approved sitemap, wireframes and designs",
    },
    {
      title: "Development",
      body: "Front end, back end and integrations built in reviewable stages on a staging site, using modern, maintainable code.",
      receive: "Working builds on staging at each milestone",
    },
    {
      title: "Testing & QA",
      body: "Cross-browser and device testing, performance and accessibility checks, and form and integration tests.",
      receive: "A tested release and a launch checklist",
    },
    {
      title: "Launch & Support",
      body: "A planned deployment with redirects and analytics in place, close monitoring after launch, then optional ongoing support.",
      receive: "A live site, documentation and a support option",
    },
  ],
};

export const WDS_TECH = {
  title: "Technologies We Use for Web Development",
  intro: [
    "We choose technology for the project's needs: performance, the team that will maintain it, integrations and budget. Here is ",
    { text: "how we select a framework", href: "/technologies/framework-selection" },
    ", and the full list is on our ",
    { text: "technologies page", href: "/technologies" },
    ".",
  ] as RichText,
  groups: [
    {
      title: "Front end",
      items: [
        { label: "React", href: "/technologies/react-development" },
        { label: "Next.js", href: "/technologies/nextjs-development" },
        { label: "TypeScript" },
        { label: "Tailwind CSS" },
      ],
    },
    {
      title: "Back end",
      items: [
        { label: "Node.js", href: "/technologies/nodejs-development" },
        { label: "Laravel", href: "/technologies/laravel-application-development" },
        { label: "Django", href: "/technologies/django-application-development" },
        { label: "MERN stack", href: "/technologies/mern-stack-development" },
      ],
    },
    {
      title: "Data and APIs",
      items: [{ label: "PostgreSQL" }, { label: "MongoDB" }, { label: "Redis" }, { label: "REST APIs" }, { label: "GraphQL" }],
    },
    {
      title: "CMS, hosting and delivery",
      items: [
        { label: "WordPress", href: "/wordpress-development" },
        { label: "Headless CMS", href: "/cms-development" },
        { label: "AWS" },
        { label: "Docker" },
        { label: "CI/CD" },
      ],
    },
  ] as { title: string; items: { label: string; href?: string }[] }[],
};

/** Requirements per industry; keyed by the industry page URL from the nav. */
export const INDUSTRY_REQUIREMENTS: Record<string, string> = {
  "/industries/healthcare-web-development": "Patient privacy, accessible booking flows and secure patient portals.",
  "/industries/dental-web-development": "Online booking, treatment pages and local search visibility for each practice.",
  "/industries/law-firm-web-development": "Practice-area structure, attorney profiles and confidential intake forms.",
  "/industries/fintech-web-development": "Strong authentication, audit trails and real-time financial data.",
  "/industries/saas-web-development": "Trial-focused marketing sites plus the product, billing and admin behind them.",
  "/industries/ecommerce-web-development": "Fast product pages, a smooth checkout and connected inventory.",
  "/industries/real-estate-web-development": "Listing search, property data feeds and agent or tenant portals.",
  "/industries/construction-web-development": "Project portfolios, quote requests and bid or document portals.",
  "/industries/manufacturing-web-development": "Product catalogs, distributor portals and ERP integration.",
  "/industries/hospitality-web-development": "Direct booking, availability and photo-rich, fast-loading pages.",
  "/industries/education-web-development": "Program pages, enrollment forms and accessible content for every learner.",
  "/industries/nonprofit-web-development": "Donation flows, volunteer sign-ups and easy content updates for small teams.",
};

export const WDS_WHY = {
  title: "Why Choose ClickMasters for Web Development?",
  intro: "What it's like to work with our web development company, in practical terms.",
  points: [
    { title: "Outcomes before stack", body: "Every project starts with your business goals and works backward into the technology, not the other way around." },
    { title: "In-house strategy, design and engineering", body: "One team handles the whole project, so nothing is lost between departments or vendors." },
    { title: "Experienced developers", body: "Projects are led by developers with 5+ years of real-world experience." },
    { title: "Fixed-price scopes", body: "Most builds are scoped up front and quoted at a fixed price, so you know the cost before work starts." },
    { title: "Code and accounts you own", body: "You get access to your code, hosting and accounts, with documentation your team can use." },
    { title: "Platform-neutral advice", body: "We build on WordPress, Shopify and custom stacks, so the recommendation fits you, not our habits." },
    { title: "US business hours", body: "A single point of contact available during US business hours, with honest answers about trade-offs." },
    { title: "Support after launch", body: "Maintenance plans keep the site updated, secure and improving after it goes live." },
  ],
};

export const WDS_STANDARDS = {
  title: "Performance, Security and Technical SEO in Every Build",
  intro: [
    "These standards are part of the scope, not extras. For existing sites, we also offer ",
    { text: "website speed optimization", href: "/website-speed-optimization" },
    " and ",
    { text: "ongoing maintenance and support", href: "/website-maintenance-services" },
    ".",
  ] as RichText,
  items: [
    { title: "Core Web Vitals", body: "Loading, interactivity and layout stability are checked during development, not only after launch." },
    { title: "Semantic HTML", body: "Proper headings, landmarks and markup that browsers, assistive technology and search engines understand." },
    { title: "Accessibility", body: "We build against WCAG 2.1 AA practices: keyboard access, contrast, labels and screen-reader testing." },
    { title: "Responsive design", body: "Layouts tested on real phone, tablet and desktop sizes." },
    { title: "Security", body: "HTTPS, secure authentication, input validation, least-privilege access and timely updates." },
    { title: "Structured data", body: "Schema markup where it describes the page accurately, such as organization, breadcrumbs and services." },
    { title: "Crawlable architecture", body: "Clean URLs, internal links, XML sitemaps, canonical tags and redirect plans." },
    { title: "Scalable infrastructure", body: "Hosting, caching and database choices sized for expected traffic, with room to grow." },
  ],
  disclaimer:
    "SEO-friendly development gives search engines a fast, crawlable site to work with. It doesn't guarantee rankings, which also depend on content, competition and links.",
};

export const WDS_COST = {
  title: "Web Development Cost and Project Planning",
  intro: [
    "Every project is quoted after we understand the scope. Our ",
    { text: "web development cost guide", href: "/costs/web-development-cost" },
    " explains typical US ranges, and ",
    { text: "why web development costs what it does", href: "/faqs/why-is-web-development-expensive" },
    " covers what you're paying for. These are the factors that move the price:",
  ] as RichText,
  factors: [
    "Number of pages, templates and content types",
    "Custom design versus an adapted theme",
    "Features and business logic",
    "Integrations with CRMs, payments, ERPs and APIs",
    "User accounts, roles and permissions",
    "Content migration from an existing site",
    "Security and compliance requirements",
    "Performance and scalability targets",
    "Ongoing maintenance and support needs",
  ],
  budgetBox: {
    title: "Planning your budget",
    body: "Start with the outcome you need and the date it matters by. We'll recommend a scope that fits, and where it helps, a first phase that launches sooner and grows later.",
  },
};

/** Case studies to feature: results are read from data/case-studies.ts. */
export const WDS_CASE_STUDY_SLUGS = [
  "proptech-build-to-rent-portfolio-management",
  "fintech-wealth-management-platform",
  "ecommerce-fashion-marketplace-platform",
];

export const WDS_FAQS: { q: string; a: RichText }[] = [
  {
    q: "What are web development services?",
    a: [
      "Web development services cover building the working parts of a website or web application: front-end interfaces, back-end logic and databases, integrations, hosting, security and performance. A professional web development company handles these alongside design and content so the site does a specific job for the business.",
    ],
  },
  {
    q: "How much do web development services cost?",
    a: [
      "It depends on scope: pages, features, integrations, custom design and compliance needs. We quote each project at a fixed price after discovery. Our ",
      { text: "web development cost guide", href: "/costs/web-development-cost" },
      " lists typical US ranges.",
    ],
  },
  {
    q: "How long does it take to build a website?",
    a: [
      "Timelines depend on scope, content readiness and how quickly decisions are made. A focused business site is much quicker than a web application with integrations. You get a milestone timeline in the written scope; see ",
      { text: "how long it takes to build a website", href: "/faqs/how-long-to-build-a-website" },
      " for the factors involved.",
    ],
  },
  {
    q: "Should I choose WordPress or a custom website?",
    a: [
      "WordPress suits content-heavy sites that marketing teams update often. Custom builds suit specific workflows, integrations and performance needs. We compare them in ",
      { text: "WordPress vs. custom website", href: "/faqs/wordpress-vs-custom-website" },
      ".",
    ],
  },
  {
    q: "What's the difference between a website and a web application?",
    a: [
      "A website mainly presents information and generates leads or sales. A web application lets users log in and do work: manage accounts, bookings, data or workflows. Many projects combine both; see ",
      { text: "website vs. web application", href: "/faqs/website-vs-web-application" },
      ".",
    ],
  },
  {
    q: "Will my new website rank on Google?",
    a: [
      "We build every site with technical SEO foundations: fast pages, crawlable structure, metadata, structured data and redirects. That gives search engines a strong site to work with, but no developer can guarantee rankings; content, competition and links matter too.",
    ],
  },
  {
    q: "Can you integrate my website with our CRM, payments or other systems?",
    a: [
      "Yes. We connect websites to CRMs, payment gateways, ERPs, marketing platforms and custom systems through our ",
      { text: "API development service", href: "/api-development" },
      ".",
    ],
  },
  {
    q: "Can you redesign my site without losing search traffic?",
    a: [
      "Yes. We inventory existing URLs, map 301 redirects, carry over metadata and monitor search performance after launch. Read more about ",
      { text: "website redesign", href: "/website-redesign-services" },
      ".",
    ],
  },
  {
    q: "Do I own the code and the website?",
    a: [
      "Yes. You own the code, content and accounts we set up for you. See ",
      { text: "do I own my website?", href: "/faqs/do-i-own-my-website" },
      " for what to check with any developer.",
    ],
  },
  {
    q: "Do you provide maintenance after launch?",
    a: [
      "Yes. Our ",
      { text: "website maintenance plans", href: "/website-maintenance-services" },
      " cover updates, security monitoring, backups, fixes and small improvements.",
    ],
  },
  {
    q: "Do you also build online stores?",
    a: [
      "Yes, on Shopify, WooCommerce, Magento and headless stacks. See ",
      { text: "ecommerce development", href: "/ecommerce-development" },
      " for details.",
    ],
  },
  {
    q: "How do we get started?",
    a: [
      "Send us a few details through the ",
      { text: "contact form", href: "/contact#contact-form" },
      " or call us during US business hours. We'll arrange a free consultation, then send a recommended approach and estimate.",
    ],
  },
];
