import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Layers,
  PenTool,
  ShoppingBag,
  Zap,
} from "lucide-react";

// Featured services: icon + real content from the services data file
const FEATURED_SERVICES = [
  {
    n: "01",
    title: "Web Development Services",
    slug: "web-development-services",
    icon: Code2,
    desc: "Professional web development services for US businesses. We design, build, and scale fast, secure, SEO-ready websites that turn visitors into customers.",
  },
  {
    n: "02",
    title: "Web Design Services (UI/UX)",
    slug: "web-design-services",
    icon: PenTool,
    desc: "Professional web design services combining UI/UX best practices. We design websites for US businesses that are beautiful, usable, and built to convert.",
  },
  {
    n: "03",
    title: "SaaS Development",
    slug: "saas-development",
    icon: Layers,
    desc: "Full-cycle SaaS development services covering MVP to scale. We build secure, multi-tenant SaaS platforms for US startups and growth-stage companies.",
  },
  {
    n: "04",
    title: "eCommerce Development",
    slug: "ecommerce-development",
    icon: ShoppingBag,
    desc: "Custom eCommerce development services that increase conversions and sales. We build fast, secure online stores for US retailers on any platform.",
  },
  {
    n: "05",
    title: "Website Speed Optimization",
    slug: "website-speed-optimization",
    icon: Zap,
    desc: "We make your site load faster, which helps both your visitors and your search rankings. Core Web Vitals, edge caching and rendering pipelines tuned to perfection.",
  },
];

const MORE_SERVICES = [
  { label: "API Development", href: "/api-development" },
  { label: "AI Chatbot Development", href: "/ai-chatbot-development" },
  { label: "AI Web Development", href: "/ai-web-development" },
  { label: "CMS Development", href: "/cms-development" },
];


// Featured services as an editorial card grid: three cards on the first row
// (warm tint), two wider cards on the second (white), as in the design.
export function ServicesSection() {
  return (
    <section id="services" className="relative bg-surface-1 py-20 md:py-28">
      <div className="layout-container px-4 sm:px-6 md:px-10">
        {/* Header: title left, intro right */}
        <div data-reveal className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-primary">
              Services
            </p>
            <h2 className="text-[clamp(2.2rem,1.4rem+3vw,3.6rem)] leading-[1.05] text-ink">
              Our <em>web development</em> services
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-soft lg:justify-self-end">
            Custom websites, web applications, online stores and AI-powered tools, designed and built by one in-house team.
          </p>
        </div>

        <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-ink-mute">
          Featured services
        </p>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {FEATURED_SERVICES.map((s, i) => {
            const Icon = s.icon;
            const firstRow = i < 3;
            return (
              <li
                key={s.slug}
                data-reveal
                style={{ "--reveal-i": firstRow ? i : i - 3 } as React.CSSProperties}
                className={firstRow ? "lg:col-span-2" : "lg:col-span-3"}
              >
                <Link
                  href={`/${s.slug}`}
                  className={`group flex h-full flex-col rounded-lg border p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_24px_48px_-32px_rgb(31_26_22/0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7 ${
                    firstRow ? "border-primary/15 bg-[#FBF4EE]" : "border-ink/10 bg-surface-1"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" strokeWidth={1.6} />
                    </span>
                    <span className="flex items-center gap-1 text-xs font-semibold text-primary">
                      {s.n}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl text-ink transition-colors group-hover:text-primary sm:text-2xl">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.desc}</p>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* More services: plain links so every service is one click from home */}
        <nav data-reveal="fade" aria-label="More services" className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="text-sm text-ink-mute">Also:</span>
          {MORE_SERVICES.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              className="text-sm font-medium text-primary underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {m.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/services"
          className="mt-8 inline-flex min-h-[2.75rem] items-center rounded-md border border-ink/25 px-6 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-background focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          View all services
        </Link>
      </div>
    </section>
  );
}
