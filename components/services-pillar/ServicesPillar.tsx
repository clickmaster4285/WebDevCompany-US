// Services hub page (/services): introduces every service and links to each
// service page. Server component: all content and links are in the initial
// HTML, and the page ships no client JavaScript of its own (the breadcrumb is
// the only client component).
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, X } from "lucide-react";
import { Breadcrumb } from "@/components/breadcrumb/Breadcrumb";
import {
  ENGAGEMENT_MODELS,
  FEATURED_INDUSTRIES,
  HERO,
  INTRO,
  PILLAR_FAQS,
  PLATFORMS,
  PROCESS_STEPS,
  QUALITY_PRACTICES,
  SERVICE_GROUPS,
  TECHNICAL_CAPABILITIES,
  TECH_STACK,
  TECHNOLOGIES,
  WHY_POINTS,
} from "@/data/services-pillar";
import { NAV_GROUPS } from "@/components/nav/navConfig";
import { caseStudies } from "@/data/case-studies";
import { US_PHONE_DISPLAY, US_PHONE_TEL } from "@/lib/seo";
import { Rich, SectionHeader, focusRing, inlineLink, primaryBtn, secondaryBtn } from "./primitives";

const featuredHrefs = new Set(FEATURED_INDUSTRIES.map((i) => i.href));
const otherIndustries = (NAV_GROUPS.find((g) => g.id === "industries")?.columns.flatMap((c) => c.links) ?? []).filter(
  (link) => !featuredHrefs.has(link.href),
);

/** "Shopify development" stays, "Web design" becomes "web design"; acronyms (SaaS, AI, API) are kept. */
function lowerFirst(title: string) {
  return /^[A-Z][a-z]/.test(title) && !/^[A-Z][a-z]*[A-Z]/.test(title.split(" ")[0]) && !/^(Shopify|WordPress|WooCommerce|Magento)/.test(title)
    ? title.charAt(0).toLowerCase() + title.slice(1)
    : title;
}

export function ServicesPillar() {
  const totalServices = SERVICE_GROUPS.reduce((n, g) => n + g.services.length, 0);

  return (
    <div className="relative overflow-hidden bg-background text-white">
      <div className="layout-container relative px-4 pb-24 pt-28 sm:px-6 md:px-12 md:pt-32">
        <Breadcrumb />

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section aria-labelledby="services-hero" className="mt-8 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="hero-rise mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-primary">{HERO.eyebrow}</p>
            <h1 id="services-hero" className="hero-rise text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {HERO.h1}
            </h1>
            <p className="hero-rise mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{HERO.lede}</p>
            <div className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className={primaryBtn}>
                Get a Free Consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <a href="#services" className={secondaryBtn}>
                Explore Our Services
              </a>
            </div>
            <p className="mt-5 text-sm text-white/60">
              Prefer to talk?{" "}
              <a href={`tel:${US_PHONE_TEL}`} className={`font-semibold text-white underline underline-offset-4 ${focusRing}`}>
                Call {US_PHONE_DISPLAY}
              </a>
            </p>
          </div>
          <div className="relative hidden overflow-hidden rounded-3xl border border-white/10 lg:block">
            <Image
              src="/services/serviceshero.webp"
              alt="Illustration of a responsive website on desktop, laptop and phone, with code, ecommerce, hosting and security icons over a map of the United States"
              width={1200}
              height={800}
              sizes="(min-width: 1024px) 40vw, 100vw"
              priority
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        {/* ── Introduction + jump navigation ───────────────────── */}
        <section aria-labelledby="services-intro" id="services" className="mt-24 scroll-mt-28">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                {totalServices} services in {SERVICE_GROUPS.length} areas
              </p>
              <h2 id="services-intro" className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                {INTRO.title}
              </h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-white/75 sm:text-lg">
              {INTRO.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <ul className="grid gap-3 pt-2 sm:grid-cols-2">
                {INTRO.benefits.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/85">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <nav aria-label="Service categories" className="mt-12">
            <ul className="flex flex-wrap gap-2">
              {SERVICE_GROUPS.map((group, i) => (
                <li key={group.id}>
                  <a
                    href={`#${group.id}`}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium text-white/80 transition-colors hover:border-primary/60 hover:text-white ${focusRing}`}
                  >
                    <span className="text-xs text-primary" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {group.navLabel}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#technologies"
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium text-white/80 transition-colors hover:border-primary/60 hover:text-white ${focusRing}`}
                >
                  <span className="text-xs text-primary" aria-hidden="true">
                    {String(SERVICE_GROUPS.length + 1).padStart(2, "0")}
                  </span>
                  Technologies
                </a>
              </li>
            </ul>
          </nav>
        </section>

        {/* ── Service categories ───────────────────────────────── */}
        {SERVICE_GROUPS.map((group, gi) => (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="mt-28 scroll-mt-28">
            <header className="mb-8 max-w-3xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Category {String(gi + 1).padStart(2, "0")} · {group.navLabel}
              </p>
              <h2 id={`${group.id}-title`} className="text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
                {group.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
                <Rich parts={group.intro} />
              </p>
            </header>

            <div className="mb-10 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <h3 className="text-base font-semibold text-white">Problems we solve</h3>
                <ul className="mt-4 space-y-3">
                  {group.problems.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-white/75">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-white/40" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <h3 className="text-base font-semibold text-white">What you get</h3>
                <ul className="mt-4 space-y-3">
                  {group.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-white/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.services.map((service) => (
                <li key={service.href}>
                  <article className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-primary/50 hover:bg-white/[0.05]">
                    <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">{service.description}</p>
                    <p className="mt-4 text-sm leading-relaxed text-white/85">
                      <span className="font-semibold text-primary">Best for: </span>
                      {service.bestFor}
                    </p>
                    <Link
                      href={service.href}
                      className={`mt-auto inline-flex min-h-[44px] items-center gap-2 pt-5 text-sm font-semibold text-white after:absolute after:inset-0 after:rounded-2xl group-hover:text-primary ${focusRing}`}
                    >
                      Explore {lowerFirst(service.title)}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </article>
                </li>
              ))}
            </ul>

            {group.guides?.length ? (
              <p className="mt-6 text-sm leading-relaxed text-white/60">
                <span className="font-semibold text-white/80">Helpful guides: </span>
                {group.guides.map((guide, i) => (
                  <span key={guide.href}>
                    {i > 0 ? " · " : null}
                    <Link href={guide.href} className={inlineLink}>
                      {guide.title}
                    </Link>
                  </span>
                ))}
              </p>
            ) : null}
          </section>
        ))}

        {/* ── Technology (category 07) ─────────────────────────── */}
        <section aria-labelledby="tech-title" id="technologies" className="mt-28 scroll-mt-28">
          <SectionHeader
            id="tech-title"
            eyebrow={`Category ${String(SERVICE_GROUPS.length + 1).padStart(2, "0")} · Technologies`}
            title="Modern Web Technologies We Build With"
            lede={
              <>
                We choose the stack for the project, not the other way round. Here is what we build with; our{" "}
                <Link href="/technologies" className={inlineLink}>
                  technology stack overview
                </Link>{" "}
                explains when each one fits.
              </>
            }
          />
          <ul className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK.map((group) => (
              <li key={group.title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <h3 className="text-base font-semibold text-white">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-white/75">
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-white">Frameworks</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {TECHNOLOGIES.map((tech) => (
                  <li key={tech.href}>
                    <Link
                      href={tech.href}
                      className={`block h-full rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-primary/50 ${focusRing}`}
                    >
                      <span className="font-semibold text-white">{tech.title} development</span>
                      <span className="mt-1 block text-sm text-white/65">{tech.note}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-semibold text-white">Commerce and content platforms</h3>
              <ul className="space-y-3">
                {PLATFORMS.map((platform) => (
                  <li key={platform.href}>
                    <Link
                      href={platform.href}
                      className={`flex min-h-[48px] items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm font-medium text-white/85 transition-colors hover:border-primary/50 hover:text-white ${focusRing}`}
                    >
                      {platform.title} development
                      <ArrowRight className="h-4 w-4 text-white/40" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-white/60">
                Not sure which platform fits?{" "}
                <Link href="/compare" className={inlineLink}>
                  Read our platform comparisons
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ── Why choose ───────────────────────────────────────── */}
        <section aria-labelledby="why-title" className="mt-28">
          <SectionHeader
            id="why-title"
            eyebrow="Why ClickMasters"
            title="Why US Businesses Choose ClickMasters as Their Web Development Partner"
            lede="Choosing a development partner is a decision you'll live with for years. Here's how we work."
          />
          <ul className="grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {WHY_POINTS.map((point) => (
              <li key={point.title} className="border-t border-white/10 pt-6">
                <h3 className="text-lg font-semibold text-white">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{point.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Process ──────────────────────────────────────────── */}
        <section aria-labelledby="process-title" className="mt-28">
          <SectionHeader
            id="process-title"
            eyebrow="Process"
            title="Our Web Development Process, Step by Step"
            lede={
              <>
                Six stages, with a review point at each one, so you always know what&apos;s happening and what comes
                next. For the detail, read{" "}
                <Link href="/blogs/our-web-development-process" className={inlineLink}>
                  how our web development process works
                </Link>
                .
              </>
            }
          />
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((step, i) => (
              <li key={step.title} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <span className="text-sm font-semibold text-primary" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{step.body}</p>
                <p className="mt-auto border-t border-white/10 pt-4 text-sm leading-relaxed text-white/85">
                  <span className="font-semibold text-primary">You receive: </span>
                  {step.receive}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Industries ───────────────────────────────────────── */}
        <section aria-labelledby="industries-title" className="mt-28">
          <SectionHeader
            id="industries-title"
            eyebrow="Industries"
            title="Web Development for the Industries We Serve"
            lede="Each industry has its own buyers, regulations and integrations. These pages explain what we build for each one."
          />
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_INDUSTRIES.map((industry) => (
              <li key={industry.href}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-primary/50">
                  <h3 className="text-lg font-semibold text-white">{industry.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{industry.body}</p>
                  <Link
                    href={industry.href}
                    aria-label={industry.title}
                    className={`mt-auto inline-flex min-h-[44px] items-center gap-2 pt-4 text-sm font-semibold text-white after:absolute after:inset-0 after:rounded-2xl group-hover:text-primary ${focusRing}`}
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              </li>
            ))}
          </ul>
          {otherIndustries.length ? (
            <div className="mt-8">
              <h3 className="mb-4 text-base font-semibold text-white/85">More industries</h3>
              <ul className="flex flex-wrap gap-2">
                {otherIndustries.map((industry) => (
                  <li key={industry.href}>
                    <Link
                      href={industry.href}
                      className={`inline-flex min-h-[44px] items-center rounded-full border border-white/15 px-4 text-sm font-medium text-white/80 transition-colors hover:border-primary/60 hover:text-white ${focusRing}`}
                    >
                      {industry.label} web development
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <p className="mt-6 text-sm">
            <Link href="/industries" className={inlineLink}>
              See all industries we work with
            </Link>
          </p>
        </section>

        {/* ── Case studies ─────────────────────────────────────── */}
        <section aria-labelledby="work-title" className="mt-28">
          <SectionHeader
            id="work-title"
            eyebrow="Our work"
            title="Web Platforms We Have Built"
            lede="Platforms we've designed, built and shipped for clients in the UK. Each case study covers the brief, the approach and the outcome."
          />
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <li key={study.slug}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-primary/50">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                    {study.category} · {study.location}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-white">{study.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{study.description}</p>
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className={`mt-auto inline-flex min-h-[44px] items-center gap-2 pt-5 text-sm font-semibold text-white after:absolute after:inset-0 after:rounded-2xl group-hover:text-primary ${focusRing}`}
                  >
                    Read the {study.category} case study
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm">
            <Link href="/case-studies" className={inlineLink}>
              See all web development case studies
            </Link>
          </p>
        </section>

        {/* ── Technical capabilities ───────────────────────────── */}
        <section aria-labelledby="capabilities-title" className="mt-28">
          <SectionHeader
            id="capabilities-title"
            eyebrow="Capabilities"
            title="Technical Capabilities Behind Every Project"
            lede="Whatever the service, these are the engineering skills that go into the build."
          />
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {TECHNICAL_CAPABILITIES.map((item) => (
              <li key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Quality ──────────────────────────────────────────── */}
        <section aria-labelledby="quality-title" className="mt-28">
          <SectionHeader
            id="quality-title"
            eyebrow="Quality"
            title="Our Approach to Quality, Performance and Scalability"
            lede="The standards we hold every release to, whether it's a five-page site or a multi-tenant platform."
          />
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {QUALITY_PRACTICES.map((item) => (
              <li key={item.title} className="border-t border-white/10 pt-6">
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Engagement models ────────────────────────────────── */}
        <section aria-labelledby="engagement-title" className="mt-28">
          <SectionHeader
            id="engagement-title"
            eyebrow="Working together"
            title="How We Work With Clients"
            lede={
              <>
                Every project starts with a conversation and a written estimate. For typical US price ranges and what
                drives them, see our{" "}
                <Link href="/costs" className={inlineLink}>
                  website and web development cost guides
                </Link>
                .
              </>
            }
          />
          <ul className="grid gap-4 md:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model) => (
              <li key={model.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="text-lg font-semibold text-white">{model.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{model.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────── */}
        <section aria-labelledby="faq-title" className="mt-28">
          <SectionHeader id="faq-title" eyebrow="FAQ" title="Web Development Services: Frequently Asked Questions" />
          <div className="max-w-4xl divide-y divide-white/10 border-y border-white/10">
            {PILLAR_FAQS.map((faq) => (
              <details key={faq.q} className="group">
                <summary
                  className={`flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-semibold text-white [&::-webkit-details-marker]:hidden ${focusRing}`}
                >
                  <h3 className="text-base font-semibold">{faq.q}</h3>
                  <ChevronDown className="h-5 w-5 shrink-0 text-white/50 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="pb-5 pr-8 text-sm leading-relaxed text-white/75 sm:text-base">
                  <Rich parts={faq.a} />
                </p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm">
            <Link href="/faqs" className={inlineLink}>
              Browse all FAQs
            </Link>
          </p>
        </section>

        {/* ── Final CTA ────────────────────────────────────────── */}
        <section
          aria-labelledby="cta-title"
          className="mt-28 rounded-3xl border border-white/10 bg-gradient-to-br from-primary/20 via-white/[0.03] to-transparent px-6 py-14 text-center sm:px-12"
        >
          <h2 id="cta-title" className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Have a Web Development Project in Mind?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Share a few details about your project. We&apos;ll recommend the right service and platform and send you a
            free estimate.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/contact" className={primaryBtn}>
              Get a Free Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link href="/contact#contact-form" className={secondaryBtn}>
              Start Your Project
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/65">
            Or call{" "}
            <a href={`tel:${US_PHONE_TEL}`} className={`font-semibold text-white underline underline-offset-4 ${focusRing}`}>
              {US_PHONE_DISPLAY}
            </a>{" "}
            during US business hours, or visit our{" "}
            <Link href="/contact" className={`font-semibold text-white underline underline-offset-4 ${focusRing}`}>
              contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
