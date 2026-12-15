// Content for the performance pillar at /website-speed-optimization.
//
// The URL is kept (it's in the nav, the services hub and sitemap); titles, H1
// and copy target "website performance optimization services".
//
// Rules for editing this file:
// - Maintenance intent belongs to /website-maintenance-services: summarize and
//   link only. Keep "maintenance services" out of the title and H1.
// - No statistics, prices, score or ranking guarantees. Core Web Vitals
//   thresholds are Google's published "good" values at the 75th percentile.
// - No case study: none of the published ones document performance results.
// - Every href must be an existing, indexable route.
import type { RichText } from "@/data/services-pillar";

export const PERF_PATH = "/website-speed-optimization";

export const PERF_META = {
  title: "Website Performance Optimization Services",
  description:
    "Website performance optimization services for US businesses: speed optimization, Core Web Vitals fixes, technical tuning, monitoring and maintenance.",
  name: "Website Performance Optimization",
  ogImage: "/services/serviceshero.webp",
};

export const PERF_HERO = {
  eyebrow: "Website performance for US businesses",
  h1: "Website Performance Optimization Services for Faster, More Reliable Sites",
  lede: "We find what's slowing your website down, fix the root causes rather than the symptoms, and help keep it fast as content, plugins and traffic change. Every engagement starts with a measured baseline, so improvements are verified, not assumed.",
  panelTitle: "Every audit covers",
  panel: [
    "Field and lab Core Web Vitals data",
    "Images, fonts and third-party scripts",
    "Server response time and caching",
    "Theme, plugin and code bottlenecks",
    "Mobile performance on real devices",
    "A prioritized fix list with estimates",
  ],
};

export const PERF_NAV = [
  { label: "Problems", href: "#problems" },
  { label: "Core Web Vitals", href: "#core-web-vitals" },
  { label: "Services", href: "#performance-services" },
  { label: "Which service?", href: "#engagements" },
  { label: "Platforms", href: "#platforms" },
  { label: "Process", href: "#process" },
  { label: "FAQs", href: "#faqs" },
];

export const PERF_PROBLEMS = {
  title: "What Poor Website Performance Costs Your Business",
  intro: "Slow or unstable pages rarely fail loudly. They quietly lose visitors, leads and trust. These are the problems we're asked to fix most often.",
  items: [
    { title: "Visitors leave before the page loads", body: "Especially on mobile connections, where heavy pages take longest." },
    { title: "Forms and checkouts feel sluggish", body: "Slow responses to taps and clicks make people hesitate or give up." },
    { title: "Layouts jump while loading", body: "Shifting content causes mis-taps and makes a site feel unreliable." },
    { title: "Weaker page experience signals", body: "Core Web Vitals are one of many signals search engines consider." },
    { title: "Wasted ad spend", body: "Paid clicks that land on slow pages are more likely to bounce." },
    { title: "Downtime and errors", body: "Outdated software, full disks or failed updates take sites offline without warning." },
  ],
};

export const CORE_WEB_VITALS = {
  title: "Core Web Vitals Explained",
  intro:
    "Core Web Vitals are Google's metrics for loading, responsiveness and visual stability. A page meets the \"good\" threshold when at least 75% of real visits do. INP replaced First Input Delay (FID) in March 2024.",
  metrics: [
    {
      abbr: "LCP",
      title: "Largest Contentful Paint (LCP)",
      measures: "How long the main content (usually a hero image or headline) takes to appear.",
      good: "2.5 seconds or less",
      causes: "Large unoptimized images, slow server response, render-blocking CSS and JavaScript, web fonts.",
    },
    {
      abbr: "INP",
      title: "Interaction to Next Paint (INP)",
      measures: "How quickly the page responds visually after a tap, click or key press.",
      good: "200 milliseconds or less",
      causes: "Heavy JavaScript, long tasks on the main thread, third-party scripts, large DOM sizes.",
    },
    {
      abbr: "CLS",
      title: "Cumulative Layout Shift (CLS)",
      measures: "How much visible content moves unexpectedly while the page loads.",
      good: "0.1 or less",
      causes: "Images and embeds without dimensions, late-loading ads or banners, font swaps.",
    },
  ],
  note: "Lab tools such as Lighthouse help diagnose problems, but Google assesses Core Web Vitals from field data collected from real visitors. We work with both, and we don't promise a particular score or ranking.",
};

export type PerfService = { id: string; title: string; body: RichText; points: string[]; href?: string };

export const PERF_SERVICES: PerfService[] = [
  {
    id: "website-speed-optimization",
    title: "Website Speed Optimization",
    body: [
      "Faster loading through image and font optimization, code splitting, caching and CDN configuration. For the basics, see ",
      { text: "how to make a website load faster", href: "/faqs/how-to-make-website-load-faster" },
      ".",
    ],
    points: ["Image and font optimization", "Caching and CDN set-up", "Removing unused CSS and JavaScript"],
  },
  {
    id: "core-web-vitals-optimization",
    title: "Core Web Vitals Optimization",
    body: [
      "Targeted fixes for failing LCP, INP and CLS, verified against field data after release. Our ",
      { text: "Core Web Vitals guide", href: "/blogs/core-web-vitals-guide" },
      " explains the metrics in more depth.",
    ],
    points: ["Diagnosis from field and lab data", "Template-level fixes", "Verification after release"],
  },
  {
    id: "website-technical-optimization",
    title: "Website Technical Optimization",
    body: ["Server, database and code tuning: slow queries, inefficient plugins or modules, missing indexes and hosting configuration that hold a site back."],
    points: ["Server and hosting review", "Database and query tuning", "Plugin, module and dependency audit"],
  },
  {
    id: "website-security-and-maintenance",
    title: "Website Security and Maintenance",
    href: "/website-maintenance-services",
    body: [
      "Keeping a site fast after optimization means keeping it updated, backed up and secure. That work is covered by our ",
      { text: "website maintenance and support services", href: "/website-maintenance-services" },
      ".",
    ],
    points: ["Core, plugin and dependency updates", "Backups and security monitoring", "Fixes and small improvements"],
  },
  {
    id: "website-monitoring",
    title: "Ongoing Website Support and Monitoring",
    body: ["Continuous tracking of real-user performance, uptime and errors, with alerts when something regresses so it's fixed before customers notice."],
    points: ["Real-user and synthetic monitoring", "Uptime and error alerts", "Regular performance reports"],
  },
];

export const PERF_ENGAGEMENTS = {
  title: "One-Time Optimization, Ongoing Maintenance or Continuous Monitoring?",
  intro: "Most sites need one of these, and many need a combination. Here's how to tell which fits.",
  items: [
    {
      title: "One-time optimization",
      bestFor: "A site that's slow now and needs a focused fix.",
      includes: ["Baseline audit", "Prioritized fixes", "Before-and-after verification"],
    },
    {
      title: "Ongoing maintenance",
      bestFor: "A site that needs updates, backups and security work every month.",
      includes: ["Software updates", "Backups and security", "Fixes and small changes"],
      link: { text: "Website maintenance plans and support", href: "/website-maintenance-services" },
    },
    {
      title: "Continuous monitoring",
      bestFor: "Sites where speed and uptime directly affect revenue.",
      includes: ["Real-user performance tracking", "Regression and uptime alerts", "Regular reports"],
    },
  ],
};

export const PERF_PLATFORMS = [
  {
    title: "WordPress",
    body: ["Plugin bloat, page builders and unoptimized media are the usual culprits. See our ", { text: "WordPress development", href: "/wordpress-development" }, " work."] as RichText,
  },
  {
    title: "WooCommerce",
    body: ["Cart fragments, heavy product queries and checkout scripts slow stores down. More on ", { text: "WooCommerce development", href: "/woocommerce-development" }, "."] as RichText,
  },
  {
    title: "Shopify",
    body: ["App scripts, theme code and large images are where most Shopify speed is lost. More on ", { text: "Shopify development", href: "/shopify-development" }, "."] as RichText,
  },
  {
    title: "Magento / Adobe Commerce",
    body: ["Caching, indexing, extensions and hosting configuration drive performance. More on ", { text: "Magento development", href: "/magento-development" }, ", or our wider ", { text: "ecommerce development", href: "/ecommerce-development" }, " work."] as RichText,
  },
  {
    title: "React and Next.js",
    body: ["JavaScript bundle size, hydration cost and rendering strategy matter most. More on ", { text: "Next.js development", href: "/technologies/nextjs-development" }, "."] as RichText,
  },
  {
    title: "Laravel, Node.js and custom apps",
    body: ["Slow queries, missing caching and API latency are common bottlenecks. More on ", { text: "web application development", href: "/web-application-development" }, "."] as RichText,
  },
];

export const PERF_PROCESS = [
  { title: "Baseline measurement", body: "Field data, lab tests and server metrics recorded for key templates, so every change can be compared." },
  { title: "Diagnosis", body: "We trace each problem to its root cause: images, scripts, server, database, theme or third parties." },
  { title: "Prioritized plan", body: "Fixes ranked by impact and effort, with a written estimate before work starts." },
  { title: "Implementation", body: "Changes made on staging first, with a rollback plan for anything risky." },
  { title: "Verification", body: "Results measured against the baseline in lab tests, then confirmed in field data as it accumulates." },
  { title: "Monitoring and upkeep", body: "Optional ongoing monitoring and maintenance so performance doesn't drift back." },
];

export const PERF_BENEFITS = {
  title: "Benefits of Website Performance Optimization",
  items: [
    { title: "Fewer lost visitors", body: "Faster pages give people less reason to leave before they see your offer." },
    { title: "Smoother interactions", body: "Forms, filters and checkouts respond quickly to taps and clicks." },
    { title: "A more stable layout", body: "Content stays where people expect it while the page loads." },
    { title: "Better page experience signals", body: "Core Web Vitals improvements support, but don't guarantee, search performance." },
    { title: "Lower hosting strain", body: "Efficient code and caching handle traffic with fewer resources." },
    { title: "Measured, not promised", body: "Every change is compared against a baseline, so you see what actually improved." },
  ],
  broader: [
    "Performance is one part of a healthy website. It works best alongside solid ",
    { text: "web development services", href: "/web-development-services" },
    " and the other work on ",
    { text: "all of our services", href: "/services" },
    ".",
  ] as RichText,
};

export const PERF_FAQS: { q: string; a: RichText }[] = [
  {
    q: "What do website performance optimization services include?",
    a: ["A baseline audit, diagnosis of root causes, a prioritized fix plan, implementation on staging, verification against the baseline and optional ongoing monitoring."],
  },
  {
    q: "Does website speed affect SEO?",
    a: [
      "Page experience, including Core Web Vitals, is one of many signals Google uses; relevance and content matter more. Speed also affects how many visitors stay. Read more on ",
      { text: "whether website speed affects SEO", href: "/faqs/does-website-speed-affect-seo" },
      ".",
    ],
  },
  {
    q: "Can you guarantee a Lighthouse score of 100?",
    a: ["No. Lab scores vary between runs and devices, and Google assesses real-visitor field data instead. We set realistic targets from your baseline and measure the improvement."],
  },
  {
    q: "What are Core Web Vitals?",
    a: [
      "Google's metrics for loading (LCP), responsiveness (INP) and visual stability (CLS). Our ",
      { text: "Core Web Vitals guide", href: "/blogs/core-web-vitals-guide" },
      " covers them in detail.",
    ],
  },
  {
    q: "How long does it take to see results?",
    a: ["Lab improvements are visible as soon as changes are released. Field data in Google's reports reflects a rolling 28-day window, so those numbers update gradually."],
  },
  {
    q: "Why is my website slow?",
    a: [
      "Common causes are large images, too many plugins or apps, third-party scripts, heavy JavaScript and slow hosting. Here's ",
      { text: "how to make a website load faster", href: "/faqs/how-to-make-website-load-faster" },
      ".",
    ],
  },
  {
    q: "Do I need to rebuild my site to make it fast?",
    a: ["Usually not. Most gains come from fixing images, scripts, caching and hosting. If the platform or theme is the real limit, we'll explain the trade-offs before recommending a rebuild."],
  },
  {
    q: "What's the difference between performance optimization and maintenance?",
    a: [
      "Optimization is focused work to make a site faster. Maintenance is ongoing upkeep: updates, backups, security and fixes. See our ",
      { text: "website maintenance services", href: "/website-maintenance-services" },
      ".",
    ],
  },
  {
    q: "How much does website maintenance cost?",
    a: [
      "It depends on the platform, the number of plugins or integrations and how much support you need. Read ",
      { text: "what website maintenance costs", href: "/faqs/website-maintenance-cost" },
      ".",
    ],
  },
  {
    q: "Which platforms do you optimize?",
    a: ["WordPress, WooCommerce, Shopify, Magento / Adobe Commerce, React and Next.js, and custom Laravel or Node.js applications."],
  },
  {
    q: "How do we get started?",
    a: [
      "Request a performance audit through the ",
      { text: "contact form", href: "/contact#contact-form" },
      " or call us during US business hours. We'll measure your baseline and send a prioritized plan and estimate.",
    ],
  },
];
