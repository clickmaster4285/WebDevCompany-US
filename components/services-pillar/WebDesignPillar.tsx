// Web design and UI/UX pillar (/web-design-services). Server component: all
// content and links are in the initial HTML; the FAQ uses native <details>,
// so the page ships no client JavaScript of its own.
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import {
  WD_CASE_STUDIES,
  WD_COST,
  WD_DESIGN_DEV,
  WD_DISCIPLINES,
  WD_FAQS,
  WD_HERO,
  WD_INDUSTRIES,
  WD_META,
  WD_NAV,
  WD_PRINCIPLES,
  WD_PROCESS,
  WD_REDESIGN,
  WD_SERVICES,
  WD_WHY,
} from "@/data/web-design-pillar";
import { US_PHONE_DISPLAY, US_PHONE_TEL } from "@/lib/seo";
import { PillarBreadcrumb, Rich, SectionHeader, focusRing, inlineLink, primaryBtn, secondaryBtn } from "./primitives";

const card = "rounded-2xl border border-white/10 bg-white/[0.03] p-6";

const featuredWork = WD_CASE_STUDIES.flatMap((entry) => {
  const study = caseStudies.find((c) => c.slug === entry.slug);
  return study ? [{ ...entry, study }] : [];
});

function eyebrow(n: number, label: string) {
  return `${String(n).padStart(2, "0")} · ${label}`;
}

export function WebDesignPillar() {
  return (
    <div className="relative overflow-hidden bg-background text-white">
      <div className="layout-container relative px-4 pb-24 pt-28 sm:px-6 md:px-12 md:pt-32">
        <PillarBreadcrumb current={WD_META.name} />

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section aria-labelledby="wd-hero" className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="hero-rise mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-primary">{WD_HERO.eyebrow}</p>
            <h1 id="wd-hero" className="hero-rise text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {WD_HERO.h1}
            </h1>
            <p className="hero-rise mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{WD_HERO.lede}</p>
            <div className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className={primaryBtn}>
                Get a Free Design Consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <a href="#work" className={secondaryBtn}>
                View Our Work
              </a>
            </div>
            <p className="mt-5 text-sm text-white/60">
              Prefer to talk?{" "}
              <a href={`tel:${US_PHONE_TEL}`} className={`font-semibold text-white underline underline-offset-4 ${focusRing}`}>
                Call {US_PHONE_DISPLAY}
              </a>
            </p>
          </div>
          <aside aria-label="What our design covers" className="rounded-3xl border border-white/10 bg-gradient-to-br from-primary/15 via-white/[0.03] to-transparent p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">What our design covers</p>
            <ul className="mt-5 space-y-3">
              {WD_HERO.covers.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <nav aria-label="On this page" className="mt-12">
          <ul className="flex flex-wrap gap-2">
            {WD_NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`inline-flex min-h-[44px] items-center rounded-full border border-white/15 px-4 text-sm font-medium text-white/80 transition-colors hover:border-primary/60 hover:text-white ${focusRing}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── 01 Disciplines ───────────────────────────────────── */}
        <section aria-labelledby="what-web-design-involves-title" id="what-web-design-involves" className="mt-24 scroll-mt-28">
          <SectionHeader
            id="what-web-design-involves-title"
            eyebrow={eyebrow(1, "What it involves")}
            title={WD_DISCIPLINES.title}
            lede={WD_DISCIPLINES.intro}
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WD_DISCIPLINES.items.map((item) => (
              <li key={item.title} className="border-t border-white/10 pt-5">
                <p className="font-semibold text-white">{item.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── 02 Services ──────────────────────────────────────── */}
        <section aria-labelledby="design-services-title" id="design-services" className="mt-28 scroll-mt-28">
          <SectionHeader
            id="design-services-title"
            eyebrow={eyebrow(2, "Services")}
            title="Our Web Design and UI/UX Design Services"
            lede="Nine design services, from a single landing page to a full design system for a growing product."
          />
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {WD_SERVICES.map((service, i) => (
              <li key={service.id} id={service.id} className={`${card} flex scroll-mt-28 flex-col`}>
                <span className="text-sm font-semibold text-primary" aria-hidden="true">
                  {String.fromCharCode(65 + i)}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  <Rich parts={service.body} />
                </p>
                <ul className="mt-4 space-y-2">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-white/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        {/* ── CTA band ─────────────────────────────────────────── */}
        <aside
          aria-label="Talk to a designer"
          className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-8 sm:px-10 lg:flex-row lg:items-center"
        >
          <p className="max-w-2xl text-lg leading-relaxed text-white/85">
            Not sure whether you need a redesign, a new site or a few focused pages? Talk it through with a designer.
          </p>
          <Link href="/contact" className={primaryBtn}>
            Get a Free Design Consultation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </aside>

        {/* ── 03 Process ───────────────────────────────────────── */}
        <section aria-labelledby="process-title" id="process" className="mt-28 scroll-mt-28">
          <SectionHeader id="process-title" eyebrow={eyebrow(3, "Process")} title={WD_PROCESS.title} lede={WD_PROCESS.intro} />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WD_PROCESS.steps.map((step, i) => (
              <li key={step.title} className={`${card} flex flex-col`}>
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

        {/* ── 04 Principles ────────────────────────────────────── */}
        <section aria-labelledby="wd-principles" className="mt-28">
          <SectionHeader id="wd-principles" eyebrow={eyebrow(4, "Standards")} title={WD_PRINCIPLES.title} />
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {WD_PRINCIPLES.items.map((item) => (
              <li key={item.title} className="border-t border-white/10 pt-6">
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{item.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl rounded-2xl border border-primary/30 bg-primary/10 p-6 text-sm leading-relaxed text-white/80">
            <span className="font-semibold text-white">Accessibility: </span>
            {WD_PRINCIPLES.accessibilityNote}
          </p>
        </section>

        {/* ── 05 Industries ────────────────────────────────────── */}
        <section aria-labelledby="industries-title" id="industries" className="mt-28 scroll-mt-28">
          <SectionHeader
            id="industries-title"
            eyebrow={eyebrow(5, "Industries")}
            title="Web Design for Your Industry"
            lede="Each industry has its own customers and expectations. These pages explain how we approach design for each one."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WD_INDUSTRIES.map((industry) => (
              <li key={industry.href}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-primary/50">
                  <h3 className="text-base font-semibold text-white">
                    <Link href={industry.href} className={`after:absolute after:inset-0 after:rounded-2xl group-hover:text-primary ${focusRing}`}>
                      {industry.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{industry.body}</p>
                </article>
              </li>
            ))}
          </ul>
        </section>

        {/* ── 06 Why us ────────────────────────────────────────── */}
        <section aria-labelledby="wd-why" className="mt-28">
          <SectionHeader id="wd-why" eyebrow={eyebrow(6, "Why ClickMasters")} title={WD_WHY.title} lede={<Rich parts={WD_WHY.intro} />} />
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {WD_WHY.points.map((point) => (
              <li key={point.title} className="border-t border-white/10 pt-6">
                <h3 className="text-base font-semibold text-white">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{point.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── 07 Design and development ────────────────────────── */}
        <section aria-labelledby="wd-design-dev" className="mt-28">
          <SectionHeader id="wd-design-dev" eyebrow={eyebrow(7, "Design and development")} title={WD_DESIGN_DEV.title} lede={WD_DESIGN_DEV.intro} />
          <div className="grid gap-4 md:grid-cols-2">
            <div className={card}>
              <h3 className="text-lg font-semibold text-primary">Design decides</h3>
              <ul className="mt-4 space-y-2">
                {WD_DESIGN_DEV.design.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className={card}>
              <h3 className="text-lg font-semibold text-white">Development delivers</h3>
              <ul className="mt-4 space-y-2">
                {WD_DESIGN_DEV.development.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-white/60" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/75">
            <Rich parts={WD_DESIGN_DEV.link} />
          </p>
        </section>

        {/* ── 08 Redesign ──────────────────────────────────────── */}
        <section aria-labelledby="redesign-title" id="redesign" className="mt-28 scroll-mt-28">
          <SectionHeader
            id="redesign-title"
            eyebrow={eyebrow(8, "Redesign")}
            title={WD_REDESIGN.title}
            lede="These are the most common signs a site has outgrown its design."
          />
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <ul className="grid gap-3 sm:grid-cols-2">
              {WD_REDESIGN.signals.map((signal) => (
                <li key={signal} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-sm text-white/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {signal}
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border border-primary/30 bg-primary/10 p-6">
              <h3 className="text-lg font-semibold text-white">{WD_REDESIGN.audit.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                <Rich parts={WD_REDESIGN.audit.body} />
              </p>
            </div>
          </div>
        </section>

        {/* ── 09 Work ──────────────────────────────────────────── */}
        <section aria-labelledby="work-title" id="work" className="mt-28 scroll-mt-28">
          <SectionHeader
            id="work-title"
            eyebrow={eyebrow(9, "Our work")}
            title="Design Work From Our Case Studies"
            lede="Projects we designed and built for clients in the UK. Each card describes the design problem and approach documented in the case study."
          />
          <ul className="grid gap-4 lg:grid-cols-3">
            {featuredWork.map(({ study, challenge, designApproach }) => (
              <li key={study.slug}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-primary/50">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                    {study.category} · {study.location} project
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-white">{study.title}</h3>
                  <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                    <div>
                      <dt className="font-semibold text-white/90">Design challenge</dt>
                      <dd className="mt-1 text-white/70">{challenge}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-white/90">Design approach</dt>
                      <dd className="mt-1 text-white/70">{designApproach}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-white/90">Implemented features</dt>
                      <dd className="mt-1 text-white/70">{study.approach.map((a) => a.title).join(" · ")}</dd>
                    </div>
                  </dl>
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
              See all case studies
            </Link>
          </p>
        </section>

        {/* ── 10 Cost ──────────────────────────────────────────── */}
        <section aria-labelledby="cost-title" id="cost" className="mt-28 scroll-mt-28">
          <SectionHeader id="cost-title" eyebrow={eyebrow(10, "Cost")} title={WD_COST.title} lede={<Rich parts={WD_COST.intro} />} />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {WD_COST.factors.map((factor) => (
              <li key={factor} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-sm text-white/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {factor}
              </li>
            ))}
          </ul>
        </section>

        {/* ── 11 FAQ ───────────────────────────────────────────── */}
        <section aria-labelledby="faqs-title" id="faqs" className="mt-28 scroll-mt-28">
          <SectionHeader id="faqs-title" eyebrow={eyebrow(11, "FAQ")} title="Web Design Services FAQs" />
          <div className="max-w-4xl divide-y divide-white/10 border-y border-white/10">
            {WD_FAQS.map((faq) => (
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
        </section>

        {/* ── Final CTA ────────────────────────────────────────── */}
        <section
          aria-labelledby="wd-cta"
          className="mt-28 rounded-3xl border border-white/10 bg-gradient-to-br from-primary/20 via-white/[0.03] to-transparent px-6 py-14 text-center sm:px-12"
        >
          <h2 id="wd-cta" className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Let&apos;s Design a Website Your Customers Will Love Using
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Tell us about your business, customers and current site. We&apos;ll recommend a design approach and send a free estimate.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/contact" className={primaryBtn}>
              Get a Free Design Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link href="/contact#contact-form" className={secondaryBtn}>
              Discuss Your Project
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
