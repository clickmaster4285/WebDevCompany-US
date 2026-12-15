// Content for the AI development pillar at /ai-web-development.
//
// The URL is kept (it's in the nav, internal links and sitemap); titles, H1 and
// copy target "AI development services" and "AI integration services".
//
// Rules for editing this file:
// - Chatbot depth belongs to /ai-chatbot-development: summarize and link only.
//   API, SaaS and web app terms belong to their own service pages.
// - No statistics, prices, client claims or model-provider partnerships. Use
//   cases are examples, not client results. The only project reference is the
//   AI component documented in data/case-studies.ts, read from that file.
// - Every href must be an existing, indexable route.
import type { RichText } from "@/data/services-pillar";

export const AI_PATH = "/ai-web-development";
export const AI_CASE_STUDY_SLUG = "ecommerce-fashion-marketplace-platform";
/** The AI component of the case study, matched by its approach title. */
export const AI_CASE_STUDY_APPROACH = "Personalized Shopping Experience";

export const AI_META = {
  title: "AI Development & Integration Services",
  description:
    "AI development and integration services for US businesses: LLM integration, AI chatbots, AI-powered web apps, workflow automation and AI features for SaaS.",
  name: "AI Development Services",
  ogImage: "/services/serviceshero.webp",
};

export const AI_HERO = {
  eyebrow: "AI development for US businesses",
  h1: "AI Development Services That Solve Real Business Problems",
  lede: "We design, build and integrate AI features into your website, web app or internal tools, starting from a specific business problem rather than the technology. If a simpler solution would work better, we'll tell you.",
  panelTitle: "How we approach AI",
  panel: [
    "Start with a measurable use case",
    "Prototype and evaluate before full build",
    "Ground answers in your own data",
    "Keep people in the loop where it matters",
    "Protect sensitive data by design",
    "Monitor quality and cost after launch",
  ],
};

export const AI_NAV = [
  { label: "Problems", href: "#problems" },
  { label: "Services", href: "#ai-services" },
  { label: "Use cases", href: "#use-cases" },
  { label: "Process", href: "#process" },
  { label: "Security", href: "#security" },
  { label: "Cost", href: "#cost" },
  { label: "FAQs", href: "#faqs" },
];

export const AI_PROBLEMS = {
  title: "What AI Development Services Solve",
  intro:
    "AI is useful when it removes a real bottleneck: repetitive work, information that's hard to find, or decisions that need more context than people have time to gather. These are the problems we're most often asked to solve.",
  items: [
    { title: "Repetitive manual work", body: "Data entry, triage, summarizing and routing that take hours of staff time each week." },
    { title: "Hard-to-find information", body: "Answers buried in documents, help centers, product catalogs or internal wikis." },
    { title: "Slow customer responses", body: "The same questions answered by hand, outside business hours or across many channels." },
    { title: "Generic user experiences", body: "Every visitor seeing the same content and products regardless of what they need." },
    { title: "Unstructured data", body: "Emails, PDFs and forms that have to be read and re-keyed before systems can use them." },
    { title: "Decisions without context", body: "Teams making calls without a quick summary of the history, documents or signals involved." },
  ],
};

export type AiService = { id: string; title: string; body: RichText; points: string[]; href?: string };

export const AI_SERVICES: AiService[] = [
  {
    id: "custom-ai-development",
    title: "Custom AI Development",
    body: ["AI features designed around your workflow and data, from a single smart form to a multi-step assistant inside your product."],
    points: ["Use-case discovery and scoping", "Custom prompts, tools and logic", "Production-ready code you own"],
  },
  {
    id: "ai-integration",
    title: "AI Integration Services",
    body: ["Adding AI capabilities to the website, web app or internal systems you already run, connected to your data and existing user accounts."],
    points: ["Integration with existing apps", "Connection to CRMs, help desks and databases", "Gradual rollout behind feature flags"],
  },
  {
    id: "ai-chatbot-development",
    title: "AI Chatbot Development",
    href: "/ai-chatbot-development",
    body: [
      "Assistants that answer questions from your own content, qualify leads and hand off to your team. Our ",
      { text: "custom AI chatbot development", href: "/ai-chatbot-development" },
      " page covers this in depth.",
    ],
    points: ["Answers grounded in your content", "Lead capture and handoff", "Website and help-center deployment"],
  },
  {
    id: "llm-integration",
    title: "LLM Integration",
    body: ["Connecting large language models to your application with retrieval, structured outputs, tool calling and guardrails, so results are useful and predictable."],
    points: ["Hosted model APIs, or open-source models where needed", "Retrieval from your documents", "Structured, validated outputs"],
  },
  {
    id: "ai-powered-web-applications",
    title: "AI-Powered Web Application Development",
    body: [
      "New web applications with AI at their core, built by the same team that handles our ",
      { text: "web application development", href: "/web-application-development" },
      ": accounts, data, dashboards and the AI features inside them.",
    ],
    points: ["Portals and dashboards with AI features", "Document and data processing apps", "Admin tools for reviewing AI output"],
  },
  {
    id: "ai-workflow-automation",
    title: "AI Workflow Automation",
    body: ["Business process automation that uses AI for the steps rules can't handle: reading documents, classifying requests, drafting replies and routing work."],
    points: ["Document and email processing", "Classification and routing", "Human approval where it matters"],
  },
  {
    id: "intelligent-api-integrations",
    title: "Intelligent API Integrations",
    body: [
      "Connecting AI services to the rest of your stack. Our ",
      { text: "API development team", href: "/api-development" },
      " builds the secure, monitored integrations AI features depend on.",
    ],
    points: ["AI services behind your own API", "Authentication and rate limits", "Logging and error handling"],
  },
  {
    id: "ai-features-for-saas",
    title: "AI Features for SaaS Products",
    body: [
      "AI capabilities that add value to a subscription product, designed alongside our ",
      { text: "SaaS development services", href: "/saas-development" },
      " with per-tenant data separation and usage controls.",
    ],
    points: ["Per-tenant data isolation", "Usage limits and cost tracking", "In-product assistants and summaries"],
  },
  {
    id: "ai-consulting",
    title: "AI Consulting and Technical Strategy",
    body: ["Help deciding where AI fits, what it should cost to run and how to build it safely, before you commit to a full project."],
    points: ["Use-case assessment", "Build vs. buy recommendations", "Architecture and data readiness review"],
  },
];

export const AI_USE_CASES = {
  title: "Practical Business Use Cases for AI",
  intro: "Examples of what AI features commonly do for businesses. They illustrate the kind of work we take on; they aren't client results.",
  items: [
    { title: "Customer support", body: "Answer common questions from your help content, draft replies for agents and route tickets to the right team." },
    { title: "Sales and lead qualification", body: "Ask qualifying questions, summarize inquiries and pass warm leads to sales with context." },
    { title: "Search and discovery", body: "Let visitors search catalogs and content in plain language instead of exact keywords." },
    { title: "Personalization", body: "Recommend products, articles or next steps based on behavior and preferences." },
    { title: "Document processing", body: "Extract fields from invoices, forms and contracts, then validate and send them to your systems." },
    { title: "Internal knowledge", body: "Give staff one place to ask questions across policies, procedures and project documents." },
  ],
};

export const AI_COMPARISON = {
  title: "Custom AI vs. Off-the-Shelf AI Solutions",
  intro: [
    "Off-the-shelf tools are often the right first step. Custom development makes sense when they can't reach your data, workflows or quality bar. For ready-made options, see our overview of ",
    { text: "AI chatbot platforms", href: "/blogs/best-ai-chatbot-platforms" },
    ".",
  ] as RichText,
  caption: "Comparison of custom AI development and off-the-shelf AI tools",
  rows: [
    { factor: "Time to start", offTheShelf: "Days", custom: "Weeks, after scoping" },
    { factor: "Up-front cost", offTheShelf: "Low; usually a subscription", custom: "Higher; a development project" },
    { factor: "Access to your data", offTheShelf: "Limited to supported connectors", custom: "Any system you can connect" },
    { factor: "Workflow fit", offTheShelf: "You adapt to the tool", custom: "Built around your process" },
    { factor: "Control over behavior", offTheShelf: "Configuration options only", custom: "Prompts, logic, guardrails and review flows" },
    { factor: "Data handling", offTheShelf: "Governed by the vendor's terms", custom: "Designed to your policies" },
    { factor: "Best for", offTheShelf: "Standard use cases and quick trials", custom: "Core workflows, sensitive data or product features" },
  ],
};

export const AI_PROCESS = [
  { title: "Use-case discovery", body: "We identify the problem, who it affects, how it's handled today and how success will be measured.", receive: "A prioritized use case and success measures" },
  { title: "Data and feasibility review", body: "We check what data exists, its quality and sensitivity, and whether AI is the right tool.", receive: "A feasibility assessment and a recommended approach" },
  { title: "Prototype and evaluation", body: "A small working prototype tested against real examples, so quality is measured before the full build.", receive: "A prototype and evaluation results" },
  { title: "Build and integration", body: "Production development with your systems, user accounts, guardrails and admin tools.", receive: "A working feature on staging" },
  { title: "Testing and launch", body: "Accuracy, security and load testing, then a staged rollout to real users.", receive: "A tested release and launch plan" },
  { title: "Monitoring and improvement", body: "Quality, usage and cost are tracked after launch, and the feature is refined over time.", receive: "Dashboards and an improvement plan" },
];

export const AI_TECHNICAL = {
  title: "Technical Approach and Integration Capabilities",
  items: [
    { title: "Model selection", body: "We choose models for the task's quality, speed, cost and data requirements, and avoid locking you into one provider where it isn't necessary." },
    { title: "Retrieval-augmented generation (RAG)", body: "Answers are grounded in your own documents and data, retrieved at query time, rather than relying on what a model happens to know." },
    { title: "Structured outputs", body: "Responses are returned in validated formats your application can use safely, not free text that has to be parsed." },
    { title: "Evaluation", body: "Test sets built from real examples measure accuracy before launch and after every change." },
    { title: "Observability", body: "Logging of inputs, outputs, latency and errors, so problems are visible and traceable." },
    { title: "Cost control", body: "Caching, model routing and usage limits keep running costs predictable as usage grows." },
  ],
  stack: {
    title: "Built on a proven web stack",
    body: [
      "AI features live inside real applications, so they're built with the same engineering as our ",
      { text: "web development services", href: "/web-development-services" },
      " and ",
      { text: "custom web development", href: "/custom-web-development" },
      " work: ",
      { text: "Node.js", href: "/technologies/nodejs-development" },
      ", ",
      { text: "Python and Django", href: "/technologies/django-application-development" },
      ", ",
      { text: "Next.js", href: "/technologies/nextjs-development" },
      " and ",
      { text: "React", href: "/technologies/react-development" },
      ". See ",
      { text: "all technologies", href: "/technologies" },
      ".",
    ] as RichText,
  },
};

export const AI_SECURITY = {
  title: "Security, Privacy and Responsible AI",
  items: [
    { title: "Data minimization", body: "Only the data a feature needs is sent to a model, and sensitive fields can be masked or excluded." },
    { title: "Access control", body: "AI features respect the same user permissions as the rest of your application." },
    { title: "Provider review", body: "We review how each AI provider handles, stores and retains data before it's used." },
    { title: "Prompt-injection defenses", body: "Inputs and retrieved content are treated as untrusted, with guardrails on what the AI can do." },
    { title: "Human oversight", body: "People review or approve AI output wherever mistakes would be costly." },
    { title: "Stated limitations", body: "Users are told when they're interacting with AI and that answers can be wrong." },
    { title: "Audit trails", body: "Inputs, outputs and decisions are logged so they can be reviewed later." },
  ],
};

export const AI_INDUSTRIES = [
  { title: "SaaS", href: "/industries/saas-web-development", body: "In-product assistants, summaries and smarter onboarding." },
  { title: "Ecommerce", href: "/industries/ecommerce-web-development", body: "Product recommendations, natural-language search and support." },
  { title: "Healthcare", href: "/industries/healthcare-web-development", body: "Administrative automation and patient FAQs, with strict privacy controls." },
  { title: "Fintech", href: "/industries/fintech-web-development", body: "Document processing and support, with audit trails and human review." },
  { title: "Law firms", href: "/industries/law-firm-web-development", body: "Intake triage and internal knowledge search, without giving legal advice." },
  { title: "Real estate", href: "/industries/real-estate-web-development", body: "Listing search in plain language and lead qualification." },
];

export const AI_COST = {
  title: "What Affects the Cost of AI Development",
  intro: "Every AI project is quoted after discovery. These are the factors that drive build and running costs:",
  factors: [
    { term: "Use-case complexity", detail: "A single task costs less than a multi-step assistant with tools and approvals." },
    { term: "Data preparation", detail: "Cleaning, structuring and indexing documents and data for retrieval." },
    { term: "Integrations", detail: "The number of systems the feature reads from and writes to." },
    { term: "Quality requirements", detail: "Evaluation sets, review workflows and the accuracy bar for launch." },
    { term: "Security and compliance", detail: "Data handling, access controls and audit requirements." },
    { term: "Usage and model costs", detail: "Ongoing model API or hosting fees, which grow with usage." },
  ],
};

export const AI_FAQS: { q: string; a: RichText }[] = [
  {
    q: "What do AI development services include?",
    a: ["Use-case discovery, data and feasibility review, prototyping and evaluation, production development and integration, testing, launch and ongoing monitoring of quality and cost."],
  },
  {
    q: "Can you add AI features to my existing website or app?",
    a: ["Yes. Most of our AI work is integration: adding search, assistants, automation or personalization to a website or web app you already run, connected to your existing data and accounts."],
  },
  {
    q: "Do we need a lot of data to use AI?",
    a: ["Often not. Many features use existing models and work from your current documents and content through retrieval. We check what you have during discovery and say plainly if it isn't enough."],
  },
  {
    q: "How much does AI development cost?",
    a: ["It depends on complexity, data preparation, integrations, quality requirements and usage. There are also running costs for model APIs or hosting. We quote after discovery and estimate running costs up front."],
  },
  {
    q: "What AI features can you build?",
    a: [
      "Chatbots and assistants, natural-language search, recommendations, document processing, classification and routing, summaries and drafting tools, and AI features inside SaaS products. For assistants specifically, see ",
      { text: "AI chatbot development", href: "/ai-chatbot-development" },
      ".",
    ],
  },
  {
    q: "What is LLM integration?",
    a: ["Connecting a large language model to your application so it can answer, summarize, extract or draft using your data, with retrieval, structured outputs and guardrails that keep results reliable."],
  },
  {
    q: "How do you keep our data private?",
    a: ["We send models only the data a feature needs, mask sensitive fields, enforce your existing permissions and review each provider's data handling before use."],
  },
  {
    q: "How do you handle wrong or made-up answers?",
    a: ["We ground answers in your data, test against real examples before launch, monitor output after launch and add human review where errors would be costly. Users are told AI answers can be wrong."],
  },
  {
    q: "Can AI build my website for me?",
    a: [
      "AI tools can speed up parts of the work, but a site that fits your business still needs strategy, design and engineering. ",
      { text: "Read our answer on whether AI can build a website", href: "/faqs/can-ai-build-a-website" },
      ".",
    ],
  },
  {
    q: "How do we get started?",
    a: [
      "Tell us about the problem you want to solve through the ",
      { text: "contact form", href: "/contact#contact-form" },
      " or by phone. We'll arrange a consultation and recommend whether, and how, AI fits.",
    ],
  },
];
