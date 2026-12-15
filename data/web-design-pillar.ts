// Content for the /web-design-services pillar page.
//
// Rules for editing this file:
// - This page owns design intent: "web design services", "UI/UX design
//   services", custom, responsive, ecommerce and landing page design. Building
//   belongs to /web-development-services (one link across, in the
//   design-and-development section). Redesign and WordPress go into depth on
//   their own pages and are only summarized here.
// - No prices or timelines: the service data and cost guide disagree, so the
//   page links to /costs/web-design-cost until the owner confirms a figure.
// - No conformance claims: accessibility is "designed with WCAG guidance in
//   mind"; formal conformance needs an independent audit.
// - Case-study cards describe documented design work only (approach items read
//   from data/case-studies.ts); performance results are not presented as
//   design outcomes.
import type { RichText } from "@/data/services-pillar";

export const WD_PATH = "/web-design-services";

export const WD_META = {
  title: "Web Design Services & UI/UX Design",
  description:
    "Custom web design and UI/UX services for US businesses: responsive layouts, UX research, prototyping, redesigns, ecommerce and landing page design.",
  name: "Web Design Services",
  ogImage: "/services/serviceshero.webp",
};

export const WD_HERO = {
  eyebrow: "Web design and UI/UX for US businesses",
  h1: "Professional Web Design Services That Turn Visitors Into Customers",
  lede: "We research how your customers think, structure your content around what they're looking for, and design interfaces that make the next step obvious. The result is a website that looks like your brand, works on every screen and is ready for developers to build.",
  covers: [
    "User and competitor research",
    "Information architecture and sitemaps",
    "Wireframes and clickable prototypes",
    "Visual UI design and design systems",
    "Responsive layouts for every screen",
    "Accessibility considered from the start",
    "Developer-ready handoff",
  ],
};

export const WD_NAV = [
  { label: "What it involves", href: "#what-web-design-involves" },
  { label: "Services", href: "#design-services" },
  { label: "Process", href: "#process" },
  { label: "Industries", href: "#industries" },
  { label: "Redesign", href: "#redesign" },
  { label: "Work", href: "#work" },
  { label: "Cost", href: "#cost" },
  { label: "FAQs", href: "#faqs" },
];

export const WD_DISCIPLINES = {
  title: "What Professional Web Design Involves",
  intro:
    "Good web design is more than a visual style. It's a set of disciplines that together decide whether visitors understand what you offer and take action. UI (user interface) design is how the site looks and responds; UX (user experience) design is how easily people get what they came for.",
  items: [
    { title: "UX research", body: "Interviews, analytics and competitor reviews that show how customers decide." },
    { title: "Information architecture", body: "Navigation, page hierarchy and content grouping that match how people search." },
    { title: "Wireframing", body: "Page layouts agreed on structure and priority before visual design starts." },
    { title: "UI design", body: "Typography, color, imagery and components that express your brand." },
    { title: "Interaction design", body: "States, feedback and micro-interactions that make the interface feel clear." },
    { title: "Responsive design", body: "Layouts planned for phones, tablets and desktops, not squeezed after the fact." },
    { title: "Accessibility", body: "Contrast, focus states, readable type and structure for assistive technology." },
    { title: "Conversion design", body: "Calls to action, forms and trust signals placed where decisions happen." },
  ],
};

export type DesignService = { id: string; title: string; body: RichText; points: string[] };

export const WD_SERVICES: DesignService[] = [
  {
    id: "custom-website-design",
    title: "Custom Website Design",
    body: [
      "Designs built for your brand, audience and goals instead of adapted from a theme. If you're weighing the options, compare ",
      { text: "custom vs. template websites", href: "/compare/custom-vs-template-website" },
      ".",
    ],
    points: ["Brand-led visual direction", "Page templates for every content type", "Designed around your sales process"],
  },
  {
    id: "ui-design",
    title: "UI Design",
    body: ["Interface design for websites and web apps: layouts, components, states and visual hierarchy that make screens easy to scan and use."],
    points: ["Component libraries", "Interactive states and feedback", "Consistent visual hierarchy"],
  },
  {
    id: "ux-design",
    title: "UX Design and Research",
    body: [
      "Research, user journeys and information architecture that remove friction between a visitor and their goal. New to the term? Here's ",
      { text: "what UX design means", href: "/faqs/what-is-ux-design" },
      ".",
    ],
    points: ["Stakeholder and user interviews", "Journey mapping and sitemaps", "Usability testing of prototypes"],
  },
  {
    id: "responsive-web-design",
    title: "Responsive Web Design",
    body: [
      "Layouts designed for phones first, then scaled up for tablets and desktops. We explain why in ",
      { text: "should a website be mobile-first?", href: "/faqs/should-website-be-mobile-first" },
    ],
    points: ["Mobile-first layouts", "Touch-friendly navigation and forms", "Breakpoints planned per template"],
  },
  {
    id: "website-redesign",
    title: "Website Redesign",
    body: [
      "Modernizing a site that underperforms or no longer fits the business, starting from what works today. Our ",
      { text: "website redesign services", href: "/website-redesign-services" },
      " cover the full rebuild and migration.",
    ],
    points: ["Audit of the current site", "Content and URL mapping", "Design that keeps what already works"],
  },
  {
    id: "ecommerce-website-design",
    title: "Ecommerce Website Design",
    body: [
      "Category, product, cart and checkout design that helps shoppers find and buy. We work with our ",
      { text: "ecommerce development team", href: "/ecommerce-development" },
      " so designs fit the platform.",
    ],
    points: ["Product and category templates", "Search and filtering UX", "Mobile checkout flows"],
  },
  {
    id: "landing-page-design",
    title: "Landing Page Design",
    body: ["Focused pages for campaigns, launches and paid traffic, with one clear offer and a short path to the form or purchase."],
    points: ["Single-goal layouts", "Message match with ads and emails", "Variants ready for A/B tests"],
  },
  {
    id: "wordpress-website-design",
    title: "WordPress Website Design",
    body: [
      "Designs planned as reusable WordPress blocks and templates, so your team can build new pages without breaking the design. The build is handled by our ",
      { text: "WordPress development services", href: "/wordpress-development" },
      ".",
    ],
    points: ["Block-based page templates", "Editor-friendly layouts", "Design tokens mapped to the theme"],
  },
  {
    id: "prototyping-and-design-systems",
    title: "Prototyping and Design Systems",
    body: ["Clickable prototypes to test flows before development, and design systems that keep every page and product screen consistent as you grow."],
    points: ["Clickable prototypes", "Documented components and tokens", "Developer handoff specs"],
  },
];

export const WD_PROCESS = {
  title: "Our UI/UX Design Process",
  intro: "Eight stages, each with a review point, so decisions are made with you and changes stay cheap.",
  steps: [
    { title: "Discovery", body: "Goals, audience, competitors and success measures agreed with your team.", receive: "A design brief and success measures" },
    { title: "Research", body: "Analytics review, user interviews or surveys, and competitor analysis.", receive: "Research findings and user needs" },
    { title: "Information architecture", body: "Sitemap, navigation and content priorities for each page type.", receive: "An approved sitemap and navigation" },
    { title: "Wireframes", body: "Low-fidelity layouts that settle structure and priority.", receive: "Wireframes for key templates" },
    { title: "Visual design", body: "Brand-led UI design for each template, on mobile and desktop.", receive: "High-fidelity designs" },
    { title: "Prototype", body: "A clickable prototype of the key journeys.", receive: "A shareable prototype" },
    { title: "Usability testing", body: "Real users or stakeholders try the prototype; we fix what trips them up.", receive: "Test findings and revised designs" },
    { title: "Developer handoff", body: "Specs, components, assets and states documented for the build team.", receive: "A design system and handoff files" },
  ],
};

export const WD_PRINCIPLES = {
  title: "Design Principles and Quality Standards",
  items: [
    { title: "Clarity first", body: "Every page answers what this is, who it's for and what to do next." },
    { title: "Mobile-first", body: "Designs start on the smallest screen and scale up." },
    { title: "Consistent components", body: "A shared design system keeps pages coherent as the site grows." },
    { title: "Readable typography", body: "Comfortable sizes, line lengths and contrast for long reading." },
    { title: "Visible hierarchy", body: "Size, weight and spacing show what matters most." },
    { title: "Fast by design", body: "Image, font and animation choices that respect page speed." },
    { title: "Accessible interactions", body: "Visible focus states, adequate touch targets and labeled controls." },
    { title: "Honest content", body: "No dark patterns, fake urgency or hidden costs." },
    { title: "Conversion-aware", body: "Calls to action, forms and trust signals placed where decisions happen." },
    { title: "Built to be built", body: "Designs specified so developers can implement them faithfully." },
  ],
  accessibilityNote:
    "Our designs are created with WCAG guidance in mind and tested with assistive technology during the project. If you need formal conformance for legal or procurement reasons, we recommend an independent accessibility audit.",
};

export const WD_INDUSTRIES = [
  { title: "Ecommerce web design", href: "/web-design-services/ecommerce", body: "Product discovery, merchandising and mobile checkout." },
  { title: "Law firm web design", href: "/web-design-services/law-firm", body: "Trust, practice-area clarity and consultation requests." },
  { title: "Education web design", href: "/web-design-services/education", body: "Program finders, enrollment paths and accessible content." },
  { title: "Hospitality web design", href: "/web-design-services/hospitality", body: "Imagery-led pages with direct booking front and center." },
  { title: "Healthcare websites", href: "/industries/healthcare-web-development", body: "Calm, accessible design and simple appointment booking." },
  { title: "Real estate websites", href: "/industries/real-estate-web-development", body: "Listing search, maps and property detail pages." },
  { title: "Fintech websites", href: "/industries/fintech-web-development", body: "Clear explanations of complex products and secure onboarding." },
  { title: "Manufacturing websites", href: "/industries/manufacturing-web-development", body: "Product catalogs, specifications and distributor inquiries." },
  { title: "Construction websites", href: "/industries/construction-web-development", body: "Project portfolios, services and quote requests." },
  { title: "SaaS websites", href: "/industries/saas-web-development", body: "Product explanation, pricing pages and trial sign-up." },
];

export const WD_WHY = {
  title: "Why Choose ClickMasters for Web Design?",
  intro: [
    "How we work, in practical terms. More about our team and values is on the ",
    { text: "about ClickMasters", href: "/about" },
    " page.",
  ] as RichText,
  points: [
    { title: "Research before pixels", body: "Designs are based on what your customers need, not on trends." },
    { title: "Designers who work with developers", body: "Design and development sit in one team, so designs are buildable." },
    { title: "Your brand, not a theme", body: "Every site is designed for your business, not adapted from a template." },
    { title: "Mobile-first by default", body: "We design for phones first because that's where many visitors start." },
    { title: "Review points at every stage", body: "You approve research, wireframes and designs before the next step." },
    { title: "Accessibility considered early", body: "Contrast, focus and structure are part of the design, not a late fix." },
    { title: "Clear communication in US hours", body: "A single point of contact and honest answers about trade-offs." },
    { title: "Files you own", body: "Design files, components and assets are handed over to you." },
  ],
};

export const WD_DESIGN_DEV = {
  title: "How Design and Development Work Together",
  intro:
    "Design decides what the site should be; development makes it real. Keeping both in one team means designs are planned for the platform, and developers understand the intent behind every screen.",
  design: ["Research and user journeys", "Sitemap and wireframes", "Visual design and design system", "Prototypes and usability testing"],
  development: ["Front-end and back-end code", "CMS and integrations", "Performance, security and hosting", "Testing and launch"],
  link: [
    "When designs are approved, our ",
    { text: "web development services", href: "/web-development-services" },
    " team builds them, working from the same design system.",
  ] as RichText,
};

export const WD_REDESIGN = {
  title: "When to Redesign Your Website",
  signals: [
    "Visitors leave without contacting you or buying",
    "The site is hard to use on phones",
    "It no longer reflects your brand or offer",
    "Your team can't update it without a developer",
    "Pages load slowly or feel dated",
    "Navigation has grown messy over the years",
    "Competitors look more credible online",
    "You've added services the site doesn't explain",
  ],
  audit: {
    title: "Audit before you redesign",
    body: [
      "A redesign shouldn't throw away what works. We review analytics, top landing pages and search rankings first, keep successful content and URLs, and map 301 redirects for anything that changes. Read more about our ",
      { text: "redesign process", href: "/website-redesign-services" },
      ", the ",
      { text: "cost of a website redesign", href: "/costs/website-redesign-cost" },
      ", and ",
      { text: "how often to redesign a website", href: "/faqs/how-often-redesign-website" },
      ".",
    ] as RichText,
  },
};

/** Design work described from each case study's documented approach. */
export const WD_CASE_STUDIES = [
  {
    slug: "ecommerce-fashion-marketplace-platform",
    challenge: "A marketplace for 340 independent brands that had to stay simple for shoppers while giving each seller control over their own products.",
    designApproach: "A mobile-first, responsive shopping experience with personalized journeys, designed for a customer base where most shopping happens on phones.",
  },
  {
    slug: "govtech-housing-allocations-platform",
    challenge: "Replacing a paper-based allocation process with a service applicants could understand and trust.",
    designApproach: "Built on the GOV.UK Design System, with a self-service applicant portal and a staff dashboard designed around real-time status.",
  },
  {
    slug: "healthtech-frailty-assessment-tool",
    challenge: "Turning inconsistent paper assessments into a digital tool clinicians could use during home visits.",
    designApproach: "Built on NHS design patterns, with a mobile-optimized assessment flow for community healthcare professionals.",
  },
];

export const WD_COST = {
  title: "What Affects the Cost of Web Design",
  intro: [
    "Every design project is quoted after we understand the scope. Typical ranges and examples are in our ",
    { text: "web design cost guide", href: "/costs/web-design-cost" },
    ". These are the factors that move the price:",
  ] as RichText,
  factors: [
    "Number of unique page templates",
    "Depth of user research",
    "Custom illustration, icons or photography direction",
    "Design system and component library",
    "Prototyping and usability testing rounds",
    "Ecommerce or web app screens",
    "Content strategy and copywriting",
    "Accessibility review",
    "Number of stakeholders and review rounds",
  ],
};

export const WD_FAQS: { q: string; a: RichText }[] = [
  {
    q: "What do web design services include?",
    a: ["Research, information architecture, wireframes, visual UI design, responsive layouts, prototypes, usability testing and a developer handoff. Most clients pair design with development so the approved design is built by the same team."],
  },
  {
    q: "What's the difference between UI and UX design?",
    a: [
      "UX design is about how easily people get what they came for: research, structure and journeys. UI design is how the interface looks and responds: layout, type, color and components. Read more about ",
      { text: "what UX design is", href: "/faqs/what-is-ux-design" },
      ".",
    ],
  },
  {
    q: "How much do web design services cost?",
    a: [
      "It depends on the number of templates, research depth, custom visuals and testing. See our ",
      { text: "web design cost guide", href: "/costs/web-design-cost" },
      " for typical ranges; we quote each project after a free consultation.",
    ],
  },
  {
    q: "How long does a website design project take?",
    a: [
      "It depends on scope, research, the number of templates and how quickly feedback comes back. You'll get a milestone timeline in the written scope. See ",
      { text: "how long it takes to build a website", href: "/faqs/how-long-to-build-a-website" },
      " for the factors involved.",
    ],
  },
  {
    q: "Do you offer custom website design or use templates?",
    a: ["Custom. We design around your brand and customers. If a template genuinely fits your budget and needs, we'll tell you."],
  },
  {
    q: "Will my website be responsive on phones and tablets?",
    a: ["Yes. We design mobile-first and specify layouts for phones, tablets and desktops, then test them on real devices during development."],
  },
  {
    q: "Can you redesign my existing website?",
    a: [
      "Yes. We audit what works first, then redesign while protecting your content and search rankings. Here's guidance on ",
      { text: "how often to redesign a website", href: "/faqs/how-often-redesign-website" },
      ".",
    ],
  },
  {
    q: "Do you design ecommerce websites?",
    a: [
      "Yes: category, product, cart and checkout design for platforms such as ",
      { text: "Shopify", href: "/shopify-development" },
      ", WooCommerce and Magento, coordinated with the build.",
    ],
  },
  {
    q: "Is accessibility part of your design process?",
    a: ["Yes. We design with WCAG guidance in mind and test with assistive technology during the project. For formal conformance, we recommend an independent audit."],
  },
  {
    q: "Do you also build the website?",
    a: ["Yes. Design and development are in one team, so the approved design is built faithfully and nothing is lost in handoff."],
  },
  {
    q: "Will I own the design files?",
    a: ["Yes. Design files, the component library and assets are handed over to you at the end of the project."],
  },
  {
    q: "How do we get started?",
    a: [
      "Book a free design consultation through the ",
      { text: "contact form", href: "/contact#contact-form" },
      " or call us during US business hours. We'll talk through your goals and send a recommended approach and estimate.",
    ],
  },
];
