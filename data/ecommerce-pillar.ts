// Content for the /ecommerce-development pillar page.
//
// Rules for editing this file:
// - This page owns "ecommerce development services" and the platform decision.
//   Platform terms belong to the child pages (Shopify, Shopify Plus,
//   WooCommerce, Magento, headless); link to them with descriptive anchors.
//   Cost detail belongs to /costs/ecommerce-website-cost; comparison detail to
//   the /compare/ pages.
// - No invented clients, revenue projections, conversion promises, timelines
//   or certifications. The only price on the page is the range published in
//   data/costdata.ts (ecommerce-website-cost). Case-study results are read
//   from data/case-studies.ts, never retyped here.
// - Every href must be an existing, indexable route.
import type { RichText } from "@/data/services-pillar";

export const ECOM_PATH = "/ecommerce-development";
export const ECOM_CASE_STUDY_SLUG = "ecommerce-fashion-marketplace-platform";
/** Results quoted from the case study, matched by their opening words. */
export const ECOM_CASE_STUDY_RESULTS = [
  "Platform launched in 22 weeks",
  "Average order value increased",
  "Mobile conversion rate increased",
  "Return rate reduced",
];

export const ECOM_META = {
  title: "Ecommerce Development Services for US Brands",
  description:
    "Ecommerce development services for US brands: custom stores, Shopify, Shopify Plus, WooCommerce, Magento, headless, B2B, migrations and integrations.",
  name: "Ecommerce Development",
  ogImage: "/services/serviceshero.webp",
};

export const ECOM_HERO = {
  eyebrow: "Ecommerce development for US brands",
  h1: "Ecommerce Development Services for Growing Brands",
  lede: "We design and build online stores on the platform that fits your catalog, order volume and team: Shopify, Shopify Plus, WooCommerce, Magento or a headless stack. Then we connect the store to the payment, inventory, shipping and marketing systems that run your business.",
  howWeBuild: [
    "Platform recommendation before any build",
    "Mobile-first product pages and checkout",
    "Payments through established gateways",
    "Inventory, ERP and shipping integrations",
    "SEO-safe structure and redirects",
    "Performance checks against Core Web Vitals",
    "A store your team can run day to day",
  ],
};

export const ECOM_NAV = [
  { label: "What it is", href: "#what-is-ecommerce-development" },
  { label: "Services", href: "#ecommerce-services" },
  { label: "Platforms", href: "#platforms" },
  { label: "Process", href: "#process" },
  { label: "Features", href: "#features" },
  { label: "Cost", href: "#cost" },
  { label: "FAQs", href: "#faqs" },
];

export const ECOM_DEFINITION = {
  title: "What Is Ecommerce Development?",
  paragraphs: [
    "Ecommerce development is the design, build and integration work behind an online store: the storefront customers browse, the catalog and checkout, the payment and shipping logic, and the connections to inventory, accounting and marketing systems. It sits on a platform (hosted, open source or headless) chosen to fit the business.",
  ] as string[],
  upLink: [
    "It's a specialized part of our ",
    { text: "broader web development services", href: "/web-development-services" },
    ", with extra focus on conversion, catalog structure and operational integrations.",
  ] as RichText,
  components: [
    { title: "Storefront and theme", body: "Home, category and product pages designed for browsing and buying." },
    { title: "Product catalog", body: "Variants, attributes, collections, search and filtering." },
    { title: "Cart and checkout", body: "A short, mobile-friendly path from cart to order confirmation." },
    { title: "Payments", body: "Card, wallet and buy-now-pay-later options through established gateways." },
    { title: "Shipping and tax", body: "Rates, zones, carriers and sales tax rules for where you sell." },
    { title: "Customer accounts", body: "Order history, saved details, wishlists and subscriptions." },
    { title: "Integrations", body: "ERP, inventory, CRM, email, reviews and analytics connected to the store." },
    { title: "Admin and operations", body: "Order management, fulfillment and reporting your team uses daily." },
  ],
};

export type EcomService = { id: string; title: string; body: RichText; points: string[] };

export const ECOM_SERVICES: EcomService[] = [
  {
    id: "custom",
    title: "Custom Ecommerce Development",
    body: [
      "Stores built around your products and buying process when a standard theme can't handle configurable products, complex pricing or unusual checkout rules.",
    ],
    points: ["Custom product configurators", "Bespoke checkout and pricing logic", "Design built around your brand"],
  },
  {
    id: "shopify",
    title: "Shopify Development",
    body: [
      "Custom themes, app integrations and store set-up through our ",
      { text: "Shopify store development services", href: "/shopify-development" },
      ", for brands that want a hosted platform their team can manage.",
    ],
    points: ["Custom Shopify themes", "App selection and integration", "Store migration onto Shopify"],
  },
  {
    id: "shopify-plus",
    title: "Shopify Plus Development",
    body: [
      "For high-volume stores, ",
      { text: "Shopify Plus development", href: "/shopify-plus-development" },
      " adds checkout customization, B2B wholesale features, automation and multiple storefronts.",
    ],
    points: ["Checkout extensions", "B2B and wholesale catalogs", "Automation with Shopify Flow"],
  },
  {
    id: "woocommerce",
    title: "WooCommerce Development",
    body: [
      "Stores that live alongside your content on WordPress. Our ",
      { text: "custom WooCommerce development", href: "/woocommerce-development" },
      " keeps them fast by avoiding stacks of overlapping plugins.",
    ],
    points: ["Custom WooCommerce themes", "Lean, maintained plugins", "Content and commerce in one system"],
  },
  {
    id: "magento",
    title: "Magento / Adobe Commerce Development",
    body: [
      "For large catalogs and complex rules, ",
      { text: "Magento and Adobe Commerce development", href: "/magento-development" },
      " covers custom builds, extensions, upgrades and performance work.",
    ],
    points: ["Multi-store and multi-currency set-ups", "Custom extensions", "Upgrades and performance tuning"],
  },
  {
    id: "headless",
    title: "Headless Commerce",
    body: [
      "A custom front end on top of a commerce back end. With ",
      { text: "headless commerce development", href: "/headless-commerce-development" },
      ", design and speed aren't limited by a theme.",
    ],
    points: ["Next.js storefronts", "Shopify or other commerce back ends via API", "Content from a headless CMS"],
  },
  {
    id: "migration",
    title: "Replatforming and Migration",
    body: [
      "Moving to a new platform without losing products, customers, orders or search traffic. We plan the data mapping, URL inventory and 301 redirects first; this guide explains ",
      { text: "how to migrate a website safely", href: "/faqs/how-to-migrate-website" },
      ".",
    ],
    points: ["Product, customer and order data mapping", "URL inventory and 301 redirects", "Test migrations before cut-over"],
  },
  {
    id: "b2b",
    title: "B2B Ecommerce",
    body: [
      "Online ordering for trade customers: account-specific pricing, quick order forms, quotes, purchase orders and credit terms, on Shopify Plus, Magento or a custom platform.",
    ],
    points: ["Customer-specific catalogs and pricing", "Quotes and purchase orders", "Reorder and bulk order tools"],
  },
  {
    id: "integrations",
    title: "Ecommerce Integrations",
    body: [
      "Connecting your store to ERP, inventory, accounting, shipping, CRM and marketing systems. Our ",
      { text: "API and integration developers", href: "/api-development" },
      " build and monitor these connections.",
    ],
    points: ["ERP and inventory sync", "Shipping and fulfillment", "CRM, email and analytics"],
  },
  {
    id: "performance",
    title: "Performance and Conversion Optimization",
    body: [
      "Faster pages and a clearer path to purchase. We combine ",
      { text: "website speed optimization", href: "/website-speed-optimization" },
      " with checkout and product-page improvements tested against your analytics.",
    ],
    points: ["Core Web Vitals improvements", "Checkout and product-page UX", "Analytics and event tracking"],
  },
];

/** Platform comparison: qualitative, no invented figures. */
export const PLATFORMS = {
  title: "How to Choose the Right Ecommerce Platform",
  intro:
    "The platform shapes your costs, flexibility and how much your team can do without a developer. This is how the main options compare; we'll recommend one after looking at your catalog, order volume and integrations.",
  columns: [
    { name: "Shopify", href: "/shopify-development" },
    { name: "Shopify Plus", href: "/shopify-plus-development" },
    { name: "WooCommerce", href: "/woocommerce-development" },
    { name: "Magento / Adobe Commerce", href: "/magento-development" },
    { name: "Headless", href: "/headless-commerce-development" },
  ],
  rows: [
    { criterion: "Hosting", values: ["Hosted by Shopify", "Hosted by Shopify", "Self-hosted (WordPress)", "Self-hosted or Adobe cloud", "Front end and back end hosted separately"] },
    { criterion: "Running cost model", values: ["Monthly plan plus apps", "Higher monthly plan", "Hosting, plugins and maintenance", "Hosting, or an Adobe Commerce license", "Back-end platform plus front-end hosting"] },
    { criterion: "Best catalog size", values: ["Small to large", "Large, high volume", "Small to medium", "Large and complex", "Any"] },
    { criterion: "Design flexibility", values: ["Theme-based, customizable", "Theme-based, customizable", "High", "High", "Complete"] },
    { criterion: "Checkout customization", values: ["Limited", "Extensive", "Full", "Full", "Depends on back end"] },
    { criterion: "B2B features", values: ["Via apps", "Built in", "Via plugins", "Built in (Adobe Commerce)", "Depends on back end"] },
    { criterion: "Team can manage it", values: ["Easily", "Easily", "With some training", "Usually needs developer support", "Needs developer support"] },
    { criterion: "Good fit for", values: ["Fast launch, growing DTC brands", "High-volume and wholesale brands", "Content-led stores on WordPress", "Complex catalogs, multi-store, B2B", "Performance- and design-led brands"] },
  ],
  comparisons: [
    { title: "Shopify vs. WooCommerce", href: "/compare/shopify-vs-woocommerce" },
    { title: "Shopify vs. Magento", href: "/compare/shopify-vs-magento" },
    { title: "Headless vs. traditional commerce", href: "/compare/headless-vs-traditional-commerce" },
    { title: "WordPress vs. Shopify", href: "/compare/wordpress-vs-shopify" },
  ],
};

export const ECOM_WHY = {
  title: "Why Ecommerce Businesses Choose ClickMasters",
  points: [
    { title: "Platform-neutral advice", body: "We build on Shopify, WooCommerce, Magento and headless stacks, so we recommend what fits rather than what we always sell." },
    { title: "Conversion in the brief", body: "Product pages, search and checkout are designed around how customers buy, not added after launch." },
    { title: "Operations, not just storefronts", body: "We plan inventory, fulfillment, ERP and accounting connections alongside the design." },
    { title: "SEO-safe launches", body: "Migrations come with URL mapping, redirects and metadata carried over." },
    { title: "Mobile-first", body: "Layouts and checkout are designed and tested on phones first." },
    { title: "Secure payment handling", body: "Card payments go through established gateways, so card data stays off your servers." },
    { title: "One in-house team", body: "Strategy, design, development and support with the same people from start to finish." },
    { title: "Store you can run", body: "Admin set up and training so your team manages products and orders day to day." },
    { title: "Support after launch", body: "Ongoing maintenance, updates and improvements once the store is live." },
  ],
};

export const ECOM_PROCESS = [
  { title: "Discovery and platform selection", body: "We review your catalog, order volume, current systems and goals, then recommend a platform.", receive: "A platform recommendation, scope and estimate" },
  { title: "UX and design", body: "Category, product, cart and checkout flows designed and reviewed with you, mobile first.", receive: "Approved wireframes and designs" },
  { title: "Build and integration", body: "Theme or storefront development, catalog set-up and integrations with payments, shipping, ERP and marketing tools.", receive: "A working store on staging" },
  { title: "Migration and testing", body: "Product, customer and order data migrated, redirects mapped, and checkout tested end to end across devices.", receive: "A tested store and a launch checklist" },
  { title: "Launch and optimization", body: "A planned go-live with analytics in place, close monitoring, then ongoing improvements and support.", receive: "A live store, documentation and a support option" },
];

export type FeatureTag = "Standard" | "Often customized" | "Custom or integration";

export const ECOM_FEATURES: { title: string; tag: FeatureTag }[] = [
  { title: "Product catalog with variants", tag: "Standard" },
  { title: "Search and filtering", tag: "Often customized" },
  { title: "Cart and checkout", tag: "Often customized" },
  { title: "Card, wallet and BNPL payments", tag: "Standard" },
  { title: "Shipping rates and carriers", tag: "Standard" },
  { title: "Sales tax calculation", tag: "Standard" },
  { title: "Customer accounts", tag: "Standard" },
  { title: "Discounts and promotions", tag: "Often customized" },
  { title: "Subscriptions", tag: "Often customized" },
  { title: "Reviews and ratings", tag: "Often customized" },
  { title: "Product configurators", tag: "Custom or integration" },
  { title: "B2B pricing and quotes", tag: "Custom or integration" },
  { title: "ERP and inventory sync", tag: "Custom or integration" },
  { title: "Multi-currency and multi-store", tag: "Custom or integration" },
  { title: "Analytics and conversion tracking", tag: "Often customized" },
];

export const ECOM_SEO = {
  title: "Ecommerce SEO and Performance Foundations",
  items: [
    { title: "Crawlable category structure", body: "Logical collections and URLs that search engines and shoppers can follow." },
    { title: "Faceted navigation control", body: "Filters that don't create thousands of duplicate, indexable URLs." },
    { title: "Product structured data", body: "Product markup that accurately describes price, availability and variants." },
    { title: "Canonical tags", body: "One indexable URL per product, even when it appears in several collections." },
    { title: "Core Web Vitals", body: "Image, script and theme work checked against loading and stability metrics." },
    { title: "Optimized images", body: "Modern formats, correct sizes and lazy loading for product imagery." },
    { title: "Redirect plans", body: "301 redirects for every changed URL during a migration or redesign." },
    { title: "XML sitemaps and robots rules", body: "Sitemaps for products and collections, with low-value pages kept out of the index." },
  ],
  note: {
    title: "Technical foundations vs. ongoing SEO",
    body: "We build the technical foundations into every store. Ongoing SEO (content, product copy, link building) is separate work, and no build on its own guarantees rankings.",
  },
  link: [
    "For existing stores, we also offer ",
    { text: "Core Web Vitals and speed optimization", href: "/website-speed-optimization" },
    ".",
  ] as RichText,
};

export const ECOM_INDUSTRIES = [
  {
    title: "Retail and direct-to-consumer",
    body: "Brand-led stores with fast product pages, subscriptions and marketing integrations.",
    links: [{ text: "Ecommerce and retail web development", href: "/industries/ecommerce-web-development" }],
  },
  {
    title: "Fashion and apparel",
    body: "Size and color variants, lookbooks, returns handling and multi-brand catalogs.",
    links: [{ text: "Fashion marketplace case study", href: "/case-studies/ecommerce-fashion-marketplace-platform" }],
  },
  {
    title: "Manufacturing",
    body: "Online catalogs, distributor ordering and ERP-connected inventory and pricing.",
    links: [
      { text: "Ecommerce for manufacturers", href: "/ecommerce-development/manufacturing" },
      { text: "Manufacturing web development", href: "/industries/manufacturing-web-development" },
    ],
  },
  {
    title: "Hospitality",
    body: "Gift cards, merchandise, bookable experiences and online ordering alongside reservations.",
    links: [{ text: "Shopify development for hospitality", href: "/shopify-development/hospitality" }],
  },
  {
    title: "B2B and wholesale",
    body: "Trade accounts, customer-specific pricing, quotes and reorder tools.",
    links: [{ text: "B2B ecommerce", href: "#service-b2b" }],
  },
];

export const ECOM_COST = {
  title: "Ecommerce Development Cost and Investment",
  intro: [
    "Ecommerce website development typically ranges from $15,000 to $250,000+, depending on platform, catalog and integrations. Our ",
    { text: "ecommerce website cost guide", href: "/costs/ecommerce-website-cost" },
    " breaks the range down by project type, and we also publish guides for ",
    { text: "Shopify", href: "/costs/shopify-development-cost" },
    " and ",
    { text: "Shopify Plus", href: "/costs/shopify-plus-cost" },
    ".",
  ] as RichText,
  factors: [
    "Platform and plan",
    "Custom design versus an adapted theme",
    "Catalog size and product complexity",
    "Checkout and pricing customization",
    "Integrations with ERP, inventory and CRM",
    "Data migration from an existing store",
    "B2B and multi-store requirements",
    "Apps, extensions and plugins",
    "Ongoing optimization and support",
  ],
  developmentFees: ["Discovery and design", "Theme or storefront build", "Integrations and migration", "Testing and launch"],
  runningCosts: ["Platform subscription or license", "Transaction and payment processing fees", "Hosting (self-hosted platforms)", "Apps and extensions", "Maintenance and support"],
};

export const ECOM_FAQS: { q: string; a: RichText }[] = [
  {
    q: "What do ecommerce development services include?",
    a: ["Platform selection, store design, theme or storefront development, catalog and checkout set-up, payment, shipping and tax configuration, integrations with your business systems, data migration, testing, launch and ongoing support."],
  },
  {
    q: "How much does ecommerce website development cost?",
    a: [
      "Most projects fall between $15,000 and $250,000+, depending on platform, design, catalog and integrations. Platform fees, payment processing and apps are running costs on top. See our ",
      { text: "ecommerce website cost guide", href: "/costs/ecommerce-website-cost" },
      ".",
    ],
  },
  {
    q: "How long does ecommerce website development take?",
    a: ["It depends on the platform, how custom the design is, the number of integrations and how much data has to be migrated. We give you a milestone timeline in the written scope before work starts."],
  },
  {
    q: "Which ecommerce platform is best for my business?",
    a: [
      "It depends on catalog size, order volume, budget and how much your team wants to manage. Shopify suits fast launches, WooCommerce suits content-led stores on WordPress, and Magento suits complex catalogs. Read ",
      { text: "the best platform for an online store", href: "/faqs/best-platform-for-online-store" },
      ".",
    ],
  },
  {
    q: "Should I choose Shopify or WooCommerce?",
    a: [
      "Shopify is hosted and easier to run; WooCommerce gives more control and keeps your store in WordPress. Our ",
      { text: "Shopify vs. WooCommerce comparison", href: "/compare/shopify-vs-woocommerce" },
      " covers the trade-offs.",
    ],
  },
  {
    q: "When does Shopify Plus make sense?",
    a: [
      "When order volume, checkout customization, wholesale or multiple storefronts outgrow standard Shopify. See ",
      { text: "what Shopify Plus development involves", href: "/shopify-plus-development" },
      ".",
    ],
  },
  {
    q: "What is headless commerce, and do I need it?",
    a: [
      "Headless separates the storefront from the commerce back end, giving full control over design and speed. It suits brands where performance and design drive revenue, and adds complexity. Compare ",
      { text: "headless vs. traditional commerce", href: "/compare/headless-vs-traditional-commerce" },
      ".",
    ],
  },
  {
    q: "Can you migrate my store without losing data or search traffic?",
    a: ["Yes, with a planned migration: we map products, customers and orders, run test migrations, inventory every URL and set up 301 redirects before cut-over, then monitor search performance after launch."],
  },
  {
    q: "Can you integrate my store with our ERP, inventory or CRM?",
    a: ["Yes. We connect stores to ERP, inventory, accounting, shipping, CRM, email and analytics tools, using platform apps where they're reliable and custom integrations where they aren't."],
  },
  {
    q: "Is my store's payment handling secure?",
    a: ["We use established payment gateways so card data is handled by the provider and stays off your servers, and we follow the platform's security practices for everything else."],
  },
  {
    q: "Will my store be SEO-friendly?",
    a: ["Yes. Every build includes crawlable structure, product structured data, canonical tags, sitemaps, fast pages and redirect plans. Ongoing SEO work is separate, and no build on its own guarantees rankings."],
  },
  {
    q: "Do you support stores after launch?",
    a: [
      "Yes. Our ",
      { text: "website maintenance and support plans", href: "/website-maintenance-services" },
      " cover updates, security, app and theme changes, and ongoing improvements.",
    ],
  },
];
