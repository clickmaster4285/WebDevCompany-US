// Website performance pillar (/website-speed-optimization). Server component:
// all content and links are in the initial HTML; the FAQ uses native
// <details>, so the page ships no client JavaScript of its own.
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import {
  CORE_WEB_VITALS,
  PERF_BENEFITS,
  PERF_ENGAGEMENTS,
  PERF_FAQS,
  PERF_HERO,
  PERF_META,
  PERF_NAV,
  PERF_PLATFORMS,
  PERF_PROBLEMS,
  PERF_PROCESS,
  PERF_SERVICES,
} from "@/data/performance-pillar";
import { US_PHONE_DISPLAY, US_PHONE_TEL } from "@/lib/seo";
import { PillarBreadcrumb, Rich, SectionHeader, focusRing, inlineLink, primaryBtn, secondaryBtn } from "./primitives";

const card = "rounded-2xl border border-white/10 bg-white/[0.03] p-6";

function eyebrow(n: number, label: string) {
  return `${String(n).padStart(2, "0")} · ${label}`;
}

export function PerformancePillar() {
  return (
    <div className="relative overflow-hidden bg-background text-white">
      <div className="layout-container relative px-4 pb-24 pt-28 sm:px-6 md:px-12 md:pt-32">
        <PillarBreadcrumb current={PERF_META.name} />

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section aria-labelledby="perf-hero" className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="hero-rise mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-primary">{PERF_HERO.eyebrow}</p>
            <h1 id="perf-hero" className="hero-rise text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {PERF_HERO.h1}
            </h1>
            <p className="hero-rise mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{PERF_HERO.lede}</p>
            <div className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className={primaryBtn}>
                Request a Website Performance Audit
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <a href="#performance-services" className={secondaryBtn}>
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
          <aside aria-label={PERF_HERO.panelTitle} className="rounded-3xl border border-white/10 bg-gradient-to-br from-primary/15 via-white/[0.03] to-transparent p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{PERF_HERO.panelTitle}</p>
            <ul className="mt-5 space-y-3">
              {PERF_HERO.panel.map((item) => (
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
            {PERF_NAV.map((item) => (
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

        {/* ── 01 Problems ──────────────────────────────────────── */}
        <section aria-labelledby="problems-title" id="problems" className="mt-24 scroll-mt-28">
          <SectionHeader id="problems-title" eyebrow={eyebrow(1, "Problems")} title={PERF_PROBLEMS.title} lede={PERF_PROBLEMS.intro} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PERF_PROBLEMS.items.map((item) => (
              <li key={item.title} className="border-t border-white/10 pt-5">
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── 02 Core Web Vitals ───────────────────────────────── */}
        <section aria-labelledby="cwv-title" id="core-web-vitals" className="mt-28 scroll-mt-28">
          <SectionHeader id="cwv-title" eyebrow={eyebrow(2, "Core Web Vitals")} title={CORE_WEB_VITALS.title} lede={CORE_WEB_VITALS.intro} />
          <ul className="grid gap-4 lg:grid-cols-3">
            {CORE_WEB_VITALS.metrics.map((metric) => (
              <li key={metric.abbr} className={card}>
                <span className="text-3xl font-bold text-primary" aria-hidden="true">
                  {metric.abbr}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-white">{metric.title}</h3>
                <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                  <div>
                    <dt className="font-semibold text-white/90">What it measures</dt>
                    <dd className="mt-1 text-white/70">{metric.measures}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-white/90">&quot;Good&quot; threshold</dt>
                    <dd className="mt-1 text-white/85">{metric.good}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-white/90">Common causes of poor scores</dt>
                    <dd className="mt-1 text-white/70">{metric.causes}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/60">{CORE_WEB_VITALS.note}</p>
        </section>

        {/* ── 03 Services ──────────────────────────────────────── */}
        <section aria-labelledby="services-title" id="performance-services" className="mt-28 scroll-mt-28">
          <SectionHeader
            id="services-title"
            eyebrow={eyebrow(3, "Services")}
            title="Our Website Performance and Maintenance Services"
            lede="Five services that make a site fast and keep it that way."
          />
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PERF_SERVICES.map((service, i) => (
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
          aria-label="Get help with a slow website"
          className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-8 sm:px-10 lg:flex-row lg:items-center"
        >
          <p className="max-w-2xl text-lg leading-relaxed text-white/85">
            Know your site is slow but not sure why? We&apos;ll measure it, find the causes and send a prioritized plan.
          </p>
          <Link href="/contact" className={primaryBtn}>
            Improve My Website Speed
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </aside>

        {/* ── 04 Engagements ───────────────────────────────────── */}
        <section aria-labelledby="engagements-title" id="engagements" className="mt-28 scroll-mt-28">
          <SectionHeader id="engagements-title" eyebrow={eyebrow(4, "Which service?")} title={PERF_ENGAGEMENTS.title} lede={PERF_ENGAGEMENTS.intro} />
          <ul className="grid gap-4 lg:grid-cols-3">
            {PERF_ENGAGEMENTS.items.map((item) => (
              <li key={item.title} className={`${card} flex flex-col`}>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  <span className="font-semibold text-primary">Best for: </span>
                  {item.bestFor}
                </p>
                <ul className="mt-4 space-y-2">
                  {item.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 text-sm text-white/75">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {inc}
                    </li>
                  ))}
                </ul>
                {item.link ? (
                  <p className="mt-auto pt-5 text-sm">
                    <Link href={item.link.href} className={inlineLink}>
                      {item.link.text}
                    </Link>
                    {" · "}
                    <Link href="/contact" className={inlineLink}>
                      Discuss website maintenance
                    </Link>
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        {/* ── 05 Platforms ─────────────────────────────────────── */}
        <section aria-labelledby="platforms-title" id="platforms" className="mt-28 scroll-mt-28">
          <SectionHeader
            id="platforms-title"
            eyebrow={eyebrow(5, "Platforms")}
            title="Platforms We Optimize and Maintain"
            lede="Every platform slows down in its own ways. These are the bottlenecks we look at first."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PERF_PLATFORMS.map((platform) => (
              <li key={platform.title} className={card}>
                <h3 className="text-lg font-semibold text-white">{platform.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  <Rich parts={platform.body} />
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── 06 Process ───────────────────────────────────────── */}
        <section aria-labelledby="process-title" id="process" className="mt-28 scroll-mt-28">
          <SectionHeader
            id="process-title"
            eyebrow={eyebrow(6, "Process")}
            title="Our Website Performance Optimization Process"
            lede="Six steps, from a measured baseline to verified results, with a rollback plan for every risky change."
          />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PERF_PROCESS.map((step, i) => (
              <li key={step.title} className={card}>
                <span className="text-sm font-semibold text-primary" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── 07 Benefits ──────────────────────────────────────── */}
        <section aria-labelledby="benefits-title" className="mt-28">
          <SectionHeader id="benefits-title" eyebrow={eyebrow(7, "Benefits")} title={PERF_BENEFITS.title} />
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {PERF_BENEFITS.items.map((item) => (
              <li key={item.title} className="border-t border-white/10 pt-6">
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{item.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 max-w-3xl rounded-2xl border border-primary/30 bg-primary/10 p-6">
            <h3 className="text-base font-semibold text-white">Part of a broader web strategy</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              <Rich parts={PERF_BENEFITS.broader} />
            </p>
          </div>
        </section>

        {/* ── 08 FAQ ───────────────────────────────────────────── */}
        <section aria-labelledby="faqs-title" id="faqs" className="mt-28 scroll-mt-28">
          <SectionHeader id="faqs-title" eyebrow={eyebrow(8, "FAQ")} title="Website Performance and Maintenance FAQs" />
          <div className="max-w-4xl divide-y divide-white/10 border-y border-white/10">
            {PERF_FAQS.map((faq) => (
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
          aria-labelledby="perf-cta"
          className="mt-28 rounded-3xl border border-white/10 bg-gradient-to-br from-primary/20 via-white/[0.03] to-transparent px-6 py-14 text-center sm:px-12"
        >
          <h2 id="perf-cta" className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Find Out What&apos;s Slowing Your Website Down
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            We&apos;ll measure your site, explain what&apos;s holding it back and send a prioritized plan with an estimate.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/contact#contact-form" className={primaryBtn}>
              Request a Website Performance Audit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link href="/contact" className={secondaryBtn}>
              Discuss Website Maintenance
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
