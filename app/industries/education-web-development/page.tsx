// app/industries/education-web-development/page.tsx
//
// Dedicated page for /industries/education-web-development (14 Dec 2026). This static segment
// takes precedence over app/industries/[...slug], which skips this slug in generateStaticParams.
// The entry in data/industries.ts is kept: it feeds the /industries index card and the sitemap
// script. Content lives in ./content.ts. Server-rendered, no animation libraries, so the page
// ships minimal client JS (only the shared Breadcrumb is a client component).
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";

import { Breadcrumb } from "@/components/breadcrumb/Breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { comboLinksForIndustrySlug } from "@/lib/related";
import { getMetadata } from "@/lib/metadata";
import { withEditedSeo } from "@/lib/cms/metadata";
import { breadcrumbJsonLd, clampDescription, SITE_URL } from "@/lib/seo";
import {
  ADVANCED_NOTE, BENEFITS, BENEFITS_NOTE, COST_FACTORS, FAQS, FEATURES, HERO, PATH, PROCESS, SECTORS, SEO,
  SEO_PRACTICES, SERVICES, WHY_US, WHY_WEBSITE,
} from "./content";

export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(
    PATH,
    getMetadata({
      title: SEO.title,
      description: SEO.description,
      slug: PATH.slice(1),
      imagePath: "/assets/industries/education-web-development-og.webp",
    }),
  );
}

const SECTION = "py-14 sm:py-16 md:py-20";
const H2 = "text-2xl font-bold tracking-tight text-ink text-balance md:text-3xl lg:text-4xl";
const LEAD = "mt-4 max-w-3xl text-base leading-relaxed text-ink-soft md:text-lg";
const CARD = "rounded-2xl border border-border/60 bg-surface-1/50 p-6";
const TEXT_LINK = "font-medium text-violet-soft underline decoration-violet/40 underline-offset-4 hover:text-ink";
const PRIMARY_BTN =
  "inline-flex min-h-[2.75rem] items-center gap-2 rounded-full bg-violet px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet/25 transition-colors hover:bg-violet/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-soft focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-8 sm:text-base";
const SECONDARY_BTN =
  "inline-flex min-h-[2.75rem] items-center gap-2 rounded-full border border-border/60 bg-surface-1/40 px-6 py-3.5 text-sm font-semibold text-ink-soft transition-colors hover:border-violet/40 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-soft sm:px-8 sm:text-base";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet/25 bg-violet/10 px-3 py-1.5 text-xs font-medium text-violet-soft">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-violet-soft" />
      {children}
    </p>
  );
}

/** Links shown under specific FAQ answers (answers stay plain text for FAQPage schema). */
const FAQ_LINKS: Record<number, { label: string; href: string }> = {
  2: { label: "Read our website cost guide", href: "/costs/website-cost" },
  5: { label: "How we approach web application development", href: "/web-application-development" },
  8: { label: "Website redesign services", href: "/website-redesign-services" },
  9: { label: "Website maintenance services", href: "/website-maintenance-services" },
};

export default function EducationWebDevelopmentPage() {
  const url = `${SITE_URL}${PATH}`;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: "Education Web Development", path: PATH },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Education Web Development",
          serviceType: "Education website development",
          description: clampDescription(SEO.description),
          url,
          provider: { "@id": `${SITE_URL}/#organization` },
          audience: { "@type": "Audience", audienceType: "Schools, colleges, universities, training providers and e-learning businesses" },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-background pb-14 pt-20 sm:pb-16 md:pb-20 lg:pt-32">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute right-0 top-0 h-[26.25rem] w-[26.25rem] rounded-full bg-violet/[0.06] blur-[120px] md:h-[38.75rem] md:w-[38.75rem]" />
        </div>
        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:px-8">
          <div className="min-w-0">
            <div className="mb-5">
              <Breadcrumb customLabels={{ industries: "Industries", "education-web-development": "Education Web Development" }} />
            </div>
            <h1 className="text-3xl font-bold leading-[1.1] tracking-tight text-ink text-balance sm:text-4xl md:text-5xl lg:text-6xl">
              {HERO.heading}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">{HERO.lead}</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {HERO.points.map((p) => (
                <li key={p} className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-surface-1/40 px-3 py-1.5 text-sm text-ink-soft">
                  <CheckCircle aria-hidden="true" className="h-3.5 w-3.5 text-violet" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={PRIMARY_BTN}>
                Get a Free Quote
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link href="/services" className={SECONDARY_BTN}>
                Explore Our Services
              </Link>
            </div>
          </div>
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-6 rounded-full bg-violet/10 blur-[60px]" />
            <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-surface-1/40 shadow-2xl md:rounded-3xl">
              <Image
                src="/assets/industries/education-website-development-mockup.webp"
                alt={HERO.imageAlt}
                width={1200}
                height={900}
                sizes="(max-width: 768px) 100vw, 45vw"
                priority
                fetchPriority="high"
                className="h-auto w-full"
              />
            </div>
            <p className="mt-3 text-center text-xs text-ink-mute">Illustrative design concept, not a client website.</p>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Why a professional website */}
        <section aria-labelledby="why-website" className={SECTION} id="overview">
          <Eyebrow>Why it matters</Eyebrow>
          <h2 id="why-website" className={H2}>Professional Website Development for Educational Institutions</h2>
          <p className={LEAD}>{WHY_WEBSITE.intro}</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_WEBSITE.items.map((i) => (
              <li key={i.title} className={CARD}>
                <h3 className="text-lg font-semibold text-ink">{i.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{i.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Services */}
        <section aria-labelledby="services" className={SECTION}>
          <Eyebrow>Services</Eyebrow>
          <h2 id="services" className={H2}>Custom Education Website Development Services</h2>
          <p className={LEAD}>
            Every project is built on our core <Link href="/web-development-services" className={TEXT_LINK}>web development services</Link> and{" "}
            <Link href="/web-design-services" className={TEXT_LINK}>web design services</Link>, shaped for the way educational institutions work.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <li key={s.title} className={`${CARD} flex flex-col`}>
                <h3 className="text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
                <Link href={s.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-violet-soft hover:text-ink">
                  {s.linkLabel}
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Features */}
        <section aria-labelledby="features" className={SECTION}>
          <Eyebrow>Features</Eyebrow>
          <h2 id="features" className={H2}>Essential Features of a Modern Education Website</h2>
          <p className={LEAD}>The features below cover most schools, colleges and training providers. We prioritize them with you based on your audiences and content.</p>
          <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <li key={f.title} className="flex gap-3">
                <CheckCircle aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-violet" />
                <div>
                  <h3 className="font-semibold text-ink">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl rounded-2xl border border-violet/20 bg-violet/[0.06] p-5 text-sm leading-relaxed text-ink-soft">
            <span className="font-semibold text-ink">Advanced features: </span>
            {ADVANCED_NOTE}
          </p>
        </section>

        {/* Sectors */}
        <section aria-labelledby="sectors" className={SECTION}>
          <Eyebrow>Sectors</Eyebrow>
          <h2 id="sectors" className={H2}>Website Development for Different Education Sectors</h2>
          <div className="mt-10 space-y-4">
            {SECTORS.map((s) => (
              <article key={s.title} className={`${CARD} grid gap-5 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-10`}>
                <div>
                  <h3 className="text-xl font-semibold text-ink">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft md:text-base">{s.text}</p>
                </div>
                <ul className="grid content-start gap-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-ink-soft">
                      <CheckCircle aria-hidden="true" className="h-4 w-4 shrink-0 text-violet" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink-mute">
            Need a specific platform? See <Link href="/wordpress-development/education" className={TEXT_LINK}>WordPress development for education</Link>.
          </p>
        </section>

        {/* Benefits */}
        <section aria-labelledby="benefits" className={SECTION}>
          <Eyebrow>Benefits</Eyebrow>
          <h2 id="benefits" className={H2}>Benefits of Professional Education Website Development</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b) => (
              <li key={b.title} className={CARD}>
                <h3 className="font-semibold text-ink">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{b.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm text-ink-mute">{BENEFITS_NOTE}</p>
        </section>

        {/* Process */}
        <section aria-labelledby="process" className={SECTION}>
          <Eyebrow>Process</Eyebrow>
          <h2 id="process" className={H2}>Our Education Website Development Process</h2>
          <p className={LEAD}>
            Eight stages, each with something your team reviews before the next begins. Read more about <Link href="/blogs/our-web-development-process" className={TEXT_LINK}>our web development process</Link>.
          </p>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <li key={p.title} className={CARD}>
                <span aria-hidden="true" className="font-mono text-sm font-bold text-violet-soft">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* SEO */}
        <section aria-labelledby="seo" className={SECTION}>
          <Eyebrow>Search visibility</Eyebrow>
          <h2 id="seo" className={H2}>SEO for Education Websites</h2>
          <p className={LEAD}>
            Search-friendly foundations are part of how we build every education website. These practices are included in development; they help search engines understand your programs but cannot guarantee rankings. Performance matters too: see our <Link href="/blogs/core-web-vitals-guide" className={TEXT_LINK}>Core Web Vitals guide</Link> and <Link href="/website-speed-optimization" className={TEXT_LINK}>website speed optimization</Link>.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SEO_PRACTICES.map((s) => (
              <li key={s.title} className={CARD}>
                <h3 className="font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Why us */}
        <section aria-labelledby="why-us" className={SECTION}>
          <Eyebrow>Why ClickMasters</Eyebrow>
          <h2 id="why-us" className={H2}>Why Choose ClickMasters for Education Web Development?</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_US.map((w) => (
              <li key={w.title} className={CARD}>
                <h3 className="flex items-start gap-2 font-semibold text-ink">
                  <CheckCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-violet" />
                  {w.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-mute">
            See examples of our work in our <Link href="/case-studies" className={TEXT_LINK}>case studies</Link>, and more articles on our <Link href="/blogs" className={TEXT_LINK}>blog</Link>.
          </p>
        </section>

        {/* Cost */}
        <section aria-labelledby="cost" className={SECTION}>
          <Eyebrow>Pricing</Eyebrow>
          <h2 id="cost" className={H2}>Education Website Development Cost</h2>
          <p className={LEAD}>
            There is no single price for an education website. We estimate each project after discovery, based on these factors. Our <Link href="/costs/website-cost" className={TEXT_LINK}>website cost guide</Link> and <Link href="/costs/website-redesign-cost" className={TEXT_LINK}>website redesign cost guide</Link> explain them in more detail.
          </p>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-border/60" role="region" aria-labelledby="cost" tabIndex={0}>
            <table className="w-full min-w-[35rem] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-surface-1">
                  <th scope="col" className="px-5 py-4 font-semibold text-ink">Cost factor</th>
                  <th scope="col" className="px-5 py-4 font-semibold text-ink">Why it affects the estimate</th>
                </tr>
              </thead>
              <tbody>
                {COST_FACTORS.map((c) => (
                  <tr key={c.title} className="border-t border-border/60">
                    <th scope="row" className="px-5 py-4 align-top font-medium text-ink">{c.title}</th>
                    <td className="px-5 py-4 leading-relaxed text-ink-soft">{c.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8">
            <Link href="/contact" className={PRIMARY_BTN}>
              Get a Free Quote
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq" className={SECTION} id="faq-section">
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="faq" className={H2}>Frequently Asked Questions</h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((f, i) => (
              <details key={f.question} className="group rounded-2xl border border-border/60 bg-surface-1/50 open:border-violet/30">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 p-5 text-left font-medium text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-soft md:p-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-sm md:text-base">{f.question}</h3>
                  <span aria-hidden="true" className="text-xl leading-none text-violet-soft transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="px-5 pb-5 text-sm leading-relaxed text-ink-soft md:px-6 md:pb-6 md:text-base">
                  <p>{f.answer}</p>
                  {FAQ_LINKS[i] ? (
                    <Link href={FAQ_LINKS[i].href} className={`mt-3 inline-block ${TEXT_LINK}`}>{FAQ_LINKS[i].label}</Link>
                  ) : null}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section aria-labelledby="final-cta" className="pb-16 pt-6 md:pb-24">
          <div className="relative overflow-hidden rounded-3xl border border-violet/25 bg-surface-1 p-8 sm:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet/15 blur-[90px]" />
            <h2 id="final-cta" className={`relative ${H2}`}>Build a Better Online Presence for Your Educational Institution</h2>
            <p className="relative mt-4 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
              Tell us about your institution, your audiences and what your current website makes difficult. We will reply with practical recommendations, offer a free consultation and prepare a quote based on your requirements.
            </p>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={PRIMARY_BTN}>
                Get a Free Quote
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link href="/industries" className={SECONDARY_BTN}>
                Other industries we serve
              </Link>
            </div>
          </div>
        </section>
      </div>

      <RelatedPages heading="Related service pages" links={comboLinksForIndustrySlug("education-web-development")} />
    </>
  );
}
