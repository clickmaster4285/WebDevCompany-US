// Ecommerce development pillar (/ecommerce-development). Server component:
// all content and links are in the initial HTML; the FAQ uses native
// <details>, so the page ships no client JavaScript of its own.
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import {
  ECOM_CASE_STUDY_RESULTS,
  ECOM_CASE_STUDY_SLUG,
  ECOM_COST,
  ECOM_DEFINITION,
  ECOM_FAQS,
  ECOM_FEATURES,
  ECOM_HERO,
  ECOM_INDUSTRIES,
  ECOM_META,
  ECOM_NAV,
  ECOM_PROCESS,
  ECOM_SEO,
  ECOM_SERVICES,
  ECOM_WHY,
  PLATFORMS,
  type FeatureTag,
} from "@/data/ecommerce-pillar";
import { US_PHONE_DISPLAY, US_PHONE_TEL } from "@/lib/seo";
import { PillarBreadcrumb, Rich, SectionHeader, focusRing, inlineLink, primaryBtn, secondaryBtn } from "./primitives";

const caseStudy = caseStudies.find((c) => c.slug === ECOM_CASE_STUDY_SLUG);
// Quoted verbatim from data/case-studies.ts, so a wording change there can't drift.
const caseStudyResults = caseStudy
  ? ECOM_CASE_STUDY_RESULTS.map((start) => caseStudy.results.find((r) => r.startsWith(start))).filter(
      (r): r is string => Boolean(r),
    )
  : [];

const card = "rounded-2xl border border-ink/10 bg-surface-1 p-6";
const tagStyle: Record<FeatureTag, string> = {
  Standard: "border-ink/15 text-ink-soft",
  "Often customized": "border-primary/40 text-primary",
  "Custom or integration": "border-ink/30 text-ink",
};

function eyebrow(n: number, label: string) {
  return `${String(n).padStart(2, "0")} · ${label}`;
}

export function EcommercePillar() {
  return (
    <div className="relative overflow-hidden bg-background text-ink">
      <div className="layout-container relative px-4 pb-24 pt-28 sm:px-6 md:px-12 md:pt-32">
        <PillarBreadcrumb current={ECOM_META.name} />

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section aria-labelledby="ecom-hero" className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="hero-rise mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-primary">{ECOM_HERO.eyebrow}</p>
            <h1 id="ecom-hero" className="hero-rise text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {ECOM_HERO.h1}
            </h1>
            <p className="hero-rise mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{ECOM_HERO.lede}</p>
            <div className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className={primaryBtn}>
                Book an Ecommerce Strategy Call
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <a href="#ecommerce-services" className={secondaryBtn}>
                Explore Our Ecommerce Solutions
              </a>
            </div>
            <p className="mt-5 text-sm text-ink-mute">
              Prefer to talk?{" "}
              <a href={`tel:${US_PHONE_TEL}`} className={`font-semibold text-ink underline underline-offset-4 ${focusRing}`}>
                Call {US_PHONE_DISPLAY}
              </a>
            </p>
          </div>
          <aside aria-label="How we build stores" className="rounded-3xl border border-ink/10 bg-gradient-to-br from-primary/15 via-ink/10 to-transparent p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">How we build stores</p>
            <ul className="mt-5 space-y-3">
              {ECOM_HERO.howWeBuild.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <nav aria-label="On this page" className="mt-12">
          <ul className="flex flex-wrap gap-2">
            {ECOM_NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`inline-flex min-h-[2.75rem] items-center rounded-full border border-ink/15 px-4 text-sm font-medium text-ink-soft transition-colors hover:border-primary/60 hover:text-ink ${focusRing}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── 01 Definition ────────────────────────────────────── */}
        <section aria-labelledby="what-is-ecommerce-development-title" id="what-is-ecommerce-development" className="mt-24 scroll-mt-28">
          <SectionHeader
            id="what-is-ecommerce-development-title"
            eyebrow={eyebrow(1, "Definition")}
            title={ECOM_DEFINITION.title}
            lede={
              <>
                {ECOM_DEFINITION.paragraphs[0]} <Rich parts={ECOM_DEFINITION.upLink} />
              </>
            }
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ECOM_DEFINITION.components.map((item) => (
              <li key={item.title} className="border-t border-ink/10 pt-5">
                <p className="font-semibold text-ink">{item.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── 02 Services ──────────────────────────────────────── */}
        <section aria-labelledby="ecommerce-services-title" id="ecommerce-services" className="mt-28 scroll-mt-28">
          <SectionHeader
            id="ecommerce-services-title"
            eyebrow={eyebrow(2, "Services")}
            title="Our Ecommerce Development Services"
            lede="Ten areas of ecommerce work, from a first Shopify store to a B2B platform connected to your ERP."
          />
          <ul className="grid gap-4 md:grid-cols-2">
            {ECOM_SERVICES.map((service, i) => (
              <li key={service.id} id={`service-${service.id}`} className={`${card} flex scroll-mt-28 flex-col`}>
                <span className="text-sm font-semibold text-primary" aria-hidden="true">
                  {String.fromCharCode(65 + i)}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-ink">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                  <Rich parts={service.body} />
                </p>
                <ul className="mt-4 space-y-2">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-ink-soft">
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
          aria-label="Talk to us about your store"
          className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-ink/10 bg-surface-1 px-6 py-8 sm:px-10 lg:flex-row lg:items-center"
        >
          <p className="max-w-2xl text-lg leading-relaxed text-ink">
            Not sure which platform or approach fits your store? We&apos;ll review your catalog and systems and recommend one.
          </p>
          <Link href="/contact" className={primaryBtn}>
            Book an Ecommerce Strategy Call
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </aside>

        {/* ── 03 Platforms ─────────────────────────────────────── */}
        <section aria-labelledby="platforms-title" id="platforms" className="mt-28 scroll-mt-28">
          <SectionHeader id="platforms-title" eyebrow={eyebrow(3, "Platforms")} title={PLATFORMS.title} lede={PLATFORMS.intro} />
          <div className="overflow-x-auto rounded-2xl border border-ink/10" tabIndex={0} role="region" aria-label="Ecommerce platform comparison">
            <table className="w-full min-w-[53.75rem] border-collapse text-left text-sm">
              <thead className="bg-surface-1">
                <tr>
                  <th scope="col" className="px-4 py-4 font-semibold text-ink">Criterion</th>
                  {PLATFORMS.columns.map((col) => (
                    <th key={col.href} scope="col" className="px-4 py-4 font-semibold">
                      <Link href={col.href} className={inlineLink}>
                        {col.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PLATFORMS.rows.map((row) => (
                  <tr key={row.criterion} className="border-t border-ink/10 align-top">
                    <th scope="row" className="px-4 py-4 font-medium text-ink">{row.criterion}</th>
                    {row.values.map((value, i) => (
                      <td key={PLATFORMS.columns[i].href} className="px-4 py-4 text-ink-soft">{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ink-mute">
            <span className="font-semibold text-ink-soft">Platform comparisons: </span>
            {PLATFORMS.comparisons.map((c, i) => (
              <span key={c.href}>
                {i > 0 ? " · " : null}
                <Link href={c.href} className={inlineLink}>
                  {c.title}
                </Link>
              </span>
            ))}
          </p>
        </section>

        {/* ── 04 Why us ────────────────────────────────────────── */}
        <section aria-labelledby="ecom-why" className="mt-28">
          <SectionHeader id="ecom-why" eyebrow={eyebrow(4, "Why ClickMasters")} title={ECOM_WHY.title} />
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {ECOM_WHY.points.map((point) => (
              <li key={point.title} className="border-t border-ink/10 pt-6">
                <h3 className="text-base font-semibold text-ink">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{point.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── 05 Process ───────────────────────────────────────── */}
        <section aria-labelledby="process-title" id="process" className="mt-28 scroll-mt-28">
          <SectionHeader
            id="process-title"
            eyebrow={eyebrow(5, "Process")}
            title="Our Ecommerce Development Process"
            lede="Five stages, with a review point at each one, from platform choice to an optimized live store."
          />
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {ECOM_PROCESS.map((step, i) => (
              <li key={step.title} className={`${card} flex flex-col`}>
                <span className="text-sm font-semibold text-primary" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
                <p className="mt-auto border-t border-ink/10 pt-4 text-sm leading-relaxed text-ink">
                  <span className="font-semibold text-primary">You receive: </span>
                  {step.receive}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── 06 Features ──────────────────────────────────────── */}
        <section aria-labelledby="features-title" id="features" className="mt-28 scroll-mt-28">
          <SectionHeader
            id="features-title"
            eyebrow={eyebrow(6, "Features")}
            title="Ecommerce Features and Functionality"
            lede="What a typical store needs, and how much of it usually comes with the platform versus custom work."
          />
          <ul className="mb-6 flex flex-wrap gap-3 text-xs" aria-label="Legend">
            {(Object.keys(tagStyle) as FeatureTag[]).map((tag) => (
              <li key={tag} className={`rounded-full border px-3 py-1 font-semibold ${tagStyle[tag]}`}>
                {tag}
              </li>
            ))}
          </ul>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ECOM_FEATURES.map((feature) => (
              <li key={feature.title} className="flex items-center justify-between gap-3 rounded-xl border border-ink/10 bg-surface-1 p-4">
                <span className="text-sm font-medium text-ink">{feature.title}</span>
                <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${tagStyle[feature.tag]}`}>{feature.tag}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── 07 SEO ───────────────────────────────────────────── */}
        <section aria-labelledby="ecom-seo" className="mt-28">
          <SectionHeader id="ecom-seo" eyebrow={eyebrow(7, "SEO and performance")} title={ECOM_SEO.title} lede={<Rich parts={ECOM_SEO.link} />} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ECOM_SEO.items.map((item) => (
              <li key={item.title} className={card}>
                <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 max-w-3xl rounded-2xl border border-primary/30 bg-primary/10 p-6">
            <h3 className="text-base font-semibold text-ink">{ECOM_SEO.note.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{ECOM_SEO.note.body}</p>
          </div>
        </section>

        {/* ── 08 Industries ────────────────────────────────────── */}
        <section aria-labelledby="ecom-industries" className="mt-28">
          <SectionHeader id="ecom-industries" eyebrow={eyebrow(8, "Industries")} title="Ecommerce Industries We Serve" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ECOM_INDUSTRIES.map((industry) => (
              <li key={industry.title} className={`${card} flex flex-col`}>
                <h3 className="text-base font-semibold text-ink">{industry.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{industry.body}</p>
                <ul className="mt-auto space-y-1.5 pt-4">
                  {industry.links.map((link) =>
                    link.href.startsWith("#") ? (
                      <li key={link.href}>
                        <a href={link.href} className={`text-sm ${inlineLink}`}>
                          {link.text}
                        </a>
                      </li>
                    ) : (
                      <li key={link.href}>
                        <Link href={link.href} className={`text-sm ${inlineLink}`}>
                          {link.text}
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        {/* ── 09 Cost ──────────────────────────────────────────── */}
        <section aria-labelledby="cost-title" id="cost" className="mt-28 scroll-mt-28">
          <SectionHeader id="cost-title" eyebrow={eyebrow(9, "Cost")} title={ECOM_COST.title} lede={<Rich parts={ECOM_COST.intro} />} />
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-ink">What drives the cost</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {ECOM_COST.factors.map((factor) => (
                  <li key={factor} className="flex items-start gap-3 rounded-xl border border-ink/10 bg-surface-1 p-4 text-sm text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {factor}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4">
              <div className={card}>
                <h3 className="text-base font-semibold text-ink">Development fees (one-time)</h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
                  {ECOM_COST.developmentFees.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className={card}>
                <h3 className="text-base font-semibold text-ink">Running costs (ongoing)</h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
                  {ECOM_COST.runningCosts.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── 10 Case study ────────────────────────────────────── */}
        {caseStudy ? (
          <section aria-labelledby="ecom-case-study" className="mt-28">
            <SectionHeader id="ecom-case-study" eyebrow={eyebrow(10, "Case study")} title="Ecommerce Case Study" />
            <article className={`${card} grid gap-8 lg:grid-cols-[1.1fr_0.9fr]`}>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                  {caseStudy.category} · {caseStudy.location} project
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-ink">{caseStudy.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-soft">{caseStudy.description}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link href={`/case-studies/${caseStudy.slug}`} className={primaryBtn}>
                    Read the full case study
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                  <Link href="/case-studies" className={secondaryBtn}>
                    See all case studies
                  </Link>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">Results reported in the case study</p>
                <ul className="mt-4 space-y-3">
                  {caseStudyResults.map((result) => (
                    <li key={result} className="flex items-start gap-3 text-sm text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {result}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </section>
        ) : null}

        {/* ── 11 FAQ ───────────────────────────────────────────── */}
        <section aria-labelledby="faqs-title" id="faqs" className="mt-28 scroll-mt-28">
          <SectionHeader id="faqs-title" eyebrow={eyebrow(11, "FAQ")} title="Ecommerce Development FAQs" />
          <div className="max-w-4xl divide-y divide-ink/10 border-y border-ink/10">
            {ECOM_FAQS.map((faq) => (
              <details key={faq.q} className="group">
                <summary
                  className={`flex min-h-[3.5rem] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-semibold text-ink [&::-webkit-details-marker]:hidden ${focusRing}`}
                >
                  <h3 className="text-base font-semibold">{faq.q}</h3>
                  <ChevronDown className="h-5 w-5 shrink-0 text-ink-mute transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="pb-5 pr-8 text-sm leading-relaxed text-ink-soft sm:text-base">
                  <Rich parts={faq.a} />
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ── Final CTA ────────────────────────────────────────── */}
        <section
          aria-labelledby="ecom-cta"
          className="mt-28 rounded-3xl border border-ink/10 bg-gradient-to-br from-primary/20 via-ink/10 to-transparent px-6 py-14 text-center sm:px-12"
        >
          <h2 id="ecom-cta" className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Ready to Build an Ecommerce Store That Sells?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
            Tell us about your products, current platform and goals. We&apos;ll recommend a platform and approach and send a free estimate.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/contact" className={primaryBtn}>
              Book an Ecommerce Strategy Call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link href="/contact#contact-form" className={secondaryBtn}>
              Start Your Store Project
            </Link>
          </div>
          <p className="mt-6 text-sm text-ink-soft">
            Or call{" "}
            <a href={`tel:${US_PHONE_TEL}`} className={`font-semibold text-ink underline underline-offset-4 ${focusRing}`}>
              {US_PHONE_DISPLAY}
            </a>{" "}
            during US business hours.
          </p>
        </section>
      </div>
    </div>
  );
}
