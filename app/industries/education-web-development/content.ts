// app/industries/education-web-development/content.ts
//
// Content for /industries/education-web-development (rebuilt 14 Dec 2026 from the owner's
// "Education Web Development – Complete SEO Content & Technical Optimization" brief).
//
// Accuracy rules followed here:
// - Only services that have their own page on this site are described as offered. LMS, student
//   portals and e-learning are presented as custom web application work (see
//   /web-application-development and /technologies/laravel-development-for-education).
// - No education clients, partnerships, testimonials, awards, certifications, enrollment figures,
//   prices or delivery timelines are stated. Benefits are described without guarantees.
// - Accessibility law is described at a general level and is not presented as legal advice.
// Specialised sibling pages (kept distinct to avoid cannibalisation and linked from here):
//   /web-design-services/education, /wordpress-development/education,
//   /technologies/laravel-development-for-education.

export const PATH = "/industries/education-web-development";

export const SEO = {
  title: "Education Web Development Services",
  description:
    "Education web development for schools, colleges, universities and training providers: responsive, accessible websites built around programs and admissions.",
};

export const HERO = {
  heading: "Education Web Development Services",
  lead:
    "ClickMasters designs and builds websites for schools, colleges, universities, training institutes and e-learning providers. We focus on what visitors actually come for: finding the right program, understanding how to apply, and getting answers quickly on any device.",
  points: ["Responsive, mobile-first builds", "Accessibility built in", "Easy-to-manage content", "You own the code"],
  imageAlt:
    "Illustration of an education website on a dark theme with program search, admissions call-to-action, program cards, upcoming events and student resources",
};

export const WHY_WEBSITE = {
  intro:
    "For most prospective students and families, the website is the first detailed look at an institution, often long before a campus visit or a phone call. A professional education website has to serve several audiences at once without making any of them work hard.",
  items: [
    { title: "Communicate institutional information", text: "Mission, leadership, policies, accreditation statements and key facts, kept current and easy to find." },
    { title: "Present courses and programs", text: "Consistent program pages with entry requirements, format, duration and outcomes, so visitors can compare options." },
    { title: "Help prospective students find what they need", text: "Clear navigation and search that match how students and parents think, not how the organization chart is drawn." },
    { title: "Simplify inquiries and admissions communication", text: "Short, focused inquiry forms and a visible path from program page to application or admissions contact." },
    { title: "Build a professional online presence", text: "A fast, polished, accessible site that reflects the quality of the teaching behind it." },
  ],
};

/** Services. `href` only where this site has a matching page. */
export const SERVICES = [
  { title: "Custom education website design", text: "Visual design and UX shaped around your audiences, brand and content, rather than a generic theme.", href: "/web-design-services/education", linkLabel: "Web design for education" },
  { title: "School website development", text: "Sites for K-12 and independent schools covering admissions, calendars, news and parent information.", href: "/web-development-services", linkLabel: "Web development services" },
  { title: "College and university website development", text: "Larger information architectures with departments, program catalogs and multiple content editors.", href: "/custom-web-development", linkLabel: "Custom web development" },
  { title: "Educational portal development", text: "Logged-in areas for students, parents or staff, scoped and built as custom web applications.", href: "/web-application-development", linkLabel: "Web application development" },
  { title: "E-learning website development", text: "Websites that present and sell online courses, with course pages, enrollment flows and links into the learning platform.", href: "/technologies/laravel-development-for-education", linkLabel: "Laravel for education" },
  { title: "Online course website development", text: "Course catalogs, instructor pages and sign-up journeys for training businesses and course creators.", href: "/cms-development", linkLabel: "CMS development" },
  { title: "Learning management system (LMS) development", text: "Custom LMS features are a web application project, scoped after discovery. Where an existing LMS already fits, we connect the website to it instead of rebuilding it.", href: "/web-application-development", linkLabel: "How we scope web applications" },
  { title: "Education website redesign", text: "Rebuilding an outdated site while protecting existing search visibility with planned redirects.", href: "/website-redesign-services", linkLabel: "Website redesign services" },
  { title: "Website maintenance and support", text: "Updates, security patches, backups, monitoring and content help after launch.", href: "/website-maintenance-services", linkLabel: "Website maintenance services" },
];

export const FEATURES = [
  { title: "Responsive, mobile-friendly design", text: "Layouts, menus and forms that work on phones, where much early research happens." },
  { title: "Course and program listings", text: "Filterable listings and structured program pages your team can update without a developer." },
  { title: "Admissions information", text: "Requirements, deadlines, fees information and next steps in one predictable place." },
  { title: "Online inquiry forms", text: "Short forms that route to the right team, with spam protection and clear confirmation messages." },
  { title: "Faculty and staff profiles", text: "Consistent profile templates with roles, expertise and contact routes." },
  { title: "Academic calendars and announcements", text: "Term dates, events and news that staff can publish and schedule." },
  { title: "Student resources and documents", text: "Handbooks, policies and forms as accessible pages or well-labeled downloads." },
  { title: "Search", text: "Site search that surfaces programs, people and documents, not just news posts." },
  { title: "Clear navigation", text: "Audience-based menus for prospective students, current students, parents and staff." },
  { title: "Contact and location details", text: "Addresses, maps, directions and department contacts, consistent across the site." },
  { title: "Secure user access", text: "Where logged-in areas are needed, role-based access, secure authentication and HTTPS throughout." },
];

export const ADVANCED_NOTE =
  "Student portals, online payments and LMS functionality are possible, but they are custom web application work: we scope them after discovery, often integrate with platforms you already use through their APIs, and recommend an existing product when it already meets your needs.";

export const SECTORS = [
  {
    title: "School Website Development",
    text: "School websites serve parents first. They need admissions information that is easy to follow, a reliable calendar of term dates and events, news and letters that staff can post quickly, and clear routes to policies and contact details. Safeguarding means being careful about what is published about pupils.",
    points: ["Admissions and open days", "Term dates and events calendar", "News and parent communication", "Policies and statutory information"],
  },
  {
    title: "College Website Development",
    text: "College sites revolve around the course catalog. Prospective students compare entry requirements, study modes and progression routes across many courses, so consistent course templates, department pages and faculty profiles matter more than a striking homepage.",
    points: ["Course catalog and search", "Department pages", "Faculty profiles", "Course-specific inquiry forms"],
  },
  {
    title: "University Website Development",
    text: "University websites are large, multi-audience estates: undergraduate and postgraduate programs, research groups, international applicants, current students and staff. The work is as much about information architecture, editorial governance and multi-team publishing as it is about design.",
    points: ["Program finder across faculties", "Research and centre pages", "Admissions by student type", "Multi-editor CMS with roles"],
  },
  {
    title: "Training Institute Website Development",
    text: "Training providers sell specific courses on specific dates. Course pages need schedules, delivery format, prerequisites and a short path to booking or inquiry, and the team needs to update dates and availability without waiting on a developer.",
    points: ["Course schedules and dates", "Corporate and individual inquiries", "Enrollment requests", "Easy content updates"],
  },
  {
    title: "E-learning Website Development",
    text: "For online learning businesses, the website is the storefront for the learning platform. It needs compelling course pages, previews, clear pricing presentation and a smooth hand-off into the platform where learning happens, whether that is an existing LMS or a custom application.",
    points: ["Course landing pages", "Previews and curriculum outlines", "Sign-up and enrollment flows", "Hand-off to the learning platform"],
  },
];

export const BENEFITS = [
  { title: "A stronger online presence", text: "A modern, consistent site that represents the institution well." },
  { title: "Programs presented clearly", text: "Structured pages that make options easy to compare." },
  { title: "Information that is easier to access", text: "Good navigation, search and accessible content for every visitor." },
  { title: "Better communication with prospective students", text: "Clear calls to action and the right contact at each step." },
  { title: "Support for admissions inquiries", text: "Simple forms that route inquiries to the right team." },
  { title: "A better mobile experience", text: "Pages and forms designed for phones, not just resized." },
  { title: "Trust through professional presentation", text: "Fast, secure and accurate pages signal a well-run institution." },
];

export const BENEFITS_NOTE =
  "A better website supports recruitment and communication; it does not guarantee enrollment numbers or search rankings, which depend on many factors beyond the site.";

export const PROCESS = [
  { title: "Discovery and institutional requirements", text: "Goals, audiences, content owners, systems in use and any accessibility or policy requirements." },
  { title: "Audience and competitor research", text: "How prospective students and parents search, and how comparable institutions present programs." },
  { title: "Website planning and structure", text: "Sitemap, navigation, page templates and content model agreed before design." },
  { title: "UI/UX design", text: "Wireframes and visual design for key templates, reviewed with your team." },
  { title: "Website development", text: "Responsive, accessible build on a CMS your editors can manage." },
  { title: "Content and SEO implementation", text: "Content migration, metadata, redirects, structured data and internal linking." },
  { title: "Testing and quality assurance", text: "Cross-device, accessibility, performance, form and link testing before launch." },
  { title: "Launch and ongoing support", text: "Planned go-live, monitoring, training for editors and maintenance options." },
];

export const SEO_PRACTICES = [
  { title: "Education keyword research", text: "Finding the terms students and parents use for programs, admissions and locations." },
  { title: "Course and program page optimization", text: "Unique titles, descriptions and content for each program page." },
  { title: "Search-friendly structure", text: "Logical URLs, hierarchy and breadcrumbs that reflect how programs are organized." },
  { title: "Local SEO where relevant", text: "Consistent name, address and contact details, especially for schools and campuses." },
  { title: "Technical SEO", text: "Indexability, canonical tags, sitemaps, redirects and structured data where accurate." },
  { title: "Mobile optimization", text: "Fast, usable pages on phones, including Core Web Vitals." },
  { title: "Internal linking", text: "Connecting program, admissions and department pages so visitors and search engines can follow them." },
  { title: "Helpful educational content", text: "Guides and FAQs that answer real applicant questions, written by people who know the subject." },
];

export const WHY_US = [
  { title: "Design and development in one team", text: "Design, front-end and back-end work planned together, so the site that launches matches the design that was approved." },
  { title: "Built for your editors", text: "A CMS and page templates your staff can use to update programs, news and events themselves." },
  { title: "Accessibility and performance from the start", text: "We design and test against WCAG guidance and performance budgets rather than fixing problems after launch." },
  { title: "SEO built into the build", text: "Clean structure, metadata, redirects and structured data are part of development, not an afterthought." },
  { title: "Custom functionality when it is needed", text: "Portals, integrations and course features built as web applications, only when they are justified." },
  { title: "You own the work", text: "Code and content belong to you, with documentation and maintenance options after launch." },
];

export const COST_FACTORS = [
  { title: "Website size and number of pages", text: "A focused school site and a multi-faculty university site are very different projects." },
  { title: "Design customization", text: "Bespoke design for key templates takes more effort than adapting an existing design system." },
  { title: "Number of courses and programs", text: "More programs mean more structured content, filtering and migration work." },
  { title: "Portal or dashboard requirements", text: "Logged-in areas, roles and dashboards are custom application work." },
  { title: "Third-party integrations", text: "Connecting admissions, CRM, LMS or payment systems depends on their APIs." },
  { title: "Content requirements", text: "Whether content is migrated, rewritten or created from scratch." },
  { title: "SEO implementation", text: "Redirect mapping, metadata and structured data, especially for redesigns." },
  { title: "Ongoing maintenance", text: "Updates, security, backups and support after launch." },
];

export const FAQS = [
  {
    question: "What is education web development?",
    answer:
      "Education web development is the planning, design and build of websites for schools, colleges, universities, training providers and e-learning businesses. It covers program and course pages, admissions information, inquiry forms, calendars, staff profiles and student resources, built to be accessible, mobile-friendly and easy for staff to update.",
  },
  {
    question: "Why does an educational institution need a professional website?",
    answer:
      "Prospective students, parents and staff rely on the website for programs, admissions, dates and contacts. A professional site makes that information easy to find and trust, supports inquiries and reduces repetitive questions to staff.",
  },
  {
    question: "How much does education website development cost?",
    answer:
      "It depends on the number of pages and programs, the level of design customization, any portal or integration requirements, content work, SEO and ongoing maintenance. We provide an estimate after understanding your requirements; our website cost guide explains the main factors.",
  },
  {
    question: "Can you develop websites for schools and universities?",
    answer:
      "Yes. We build websites for schools, colleges, universities and training providers, scaling the structure, CMS roles and templates to the size of the institution.",
  },
  {
    question: "Can an education website include course listings?",
    answer:
      "Yes. Course and program listings are usually built as structured content with consistent fields such as level, duration, mode of study and entry requirements, so they can be filtered, searched and updated by your team.",
  },
  {
    question: "Can you build an online learning website?",
    answer:
      "We build websites that present and sell online courses and connect to the platform where learning happens. Custom learning features, such as an LMS or student portal, are scoped as web application projects; where an existing LMS already fits your needs, we usually recommend integrating with it.",
  },
  {
    question: "What features should a school website include?",
    answer:
      "Admissions information, a term dates and events calendar, news and parent communication, staff contacts, policies, clear navigation, search, contact and location details, and a responsive, accessible design.",
  },
  {
    question: "Is education website development SEO-friendly?",
    answer:
      "Ours is built to be: clean URLs and headings, fast pages, metadata, sitemaps, redirects for redesigns, structured data where accurate and internal links between program and admissions pages. Rankings still depend on content quality and competition, so no one can guarantee them.",
  },
  {
    question: "Can you redesign an existing educational website?",
    answer:
      "Yes. A redesign starts with an audit of your content, analytics and search visibility, then moves to a new structure and design, with redirects planned so existing pages do not lose their value.",
  },
  {
    question: "Do you provide ongoing website maintenance?",
    answer:
      "Yes. We offer maintenance and support covering updates, security patches, backups, monitoring and help with content changes after launch.",
  },
];
