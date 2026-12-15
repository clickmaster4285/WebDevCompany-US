// AI development pillar (/ai-web-development). Server component: all content
// and links are in the initial HTML; the FAQ uses native <details>, so the
// page ships no client JavaScript of its own.
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import {
  AI_CASE_STUDY_APPROACH,
  AI_CASE_STUDY_SLUG,
  AI_COMPARISON,
  AI_COST,
  AI_FAQS,
  AI_HERO,
  AI_INDUSTRIES,
  AI_META,
  AI_NAV,
  AI_PROBLEMS,
  AI_PROCESS,
  AI_SECURITY,
  AI_SERVICES,
  AI_TECHNICAL,
  AI_USE_CASES,
} from "@/data/ai-pillar";
import { US_PHONE_DISPLAY, US_PHONE_TEL } from "@/lib/seo";
import { PillarBreadcrumb, Rich, SectionHeader, focusRing, primaryBtn, secondaryBtn } from "./primitives";

const card = "rounded-2xl border border-white/10 bg-white/[0.03] p-6";

const caseStudy = caseStudies.find((c) => c.slug === AI_CASE_STUDY_SLUG);
const aiComponent = caseStudy?.approach.find((a) => a.title === AI_CASE_STUDY_APPROACH);

function eyebrow(n: number, label: string) {
  return `${String(n).padStart(2, "0")} · ${label}`;
}

export function AiPillar() {
  let n = 0;
  const next = (label: string) => eyebrow(++n, label);

  return (
    <div className="relative overflow-hidden bg-background text-white">
      <div className="layout-container relative px-4 pb-24 pt-28 sm:px-6 md:px-12 md:pt-32">
        <PillarBreadcrumb current={AI_META.name} />

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section aria-labelledby="ai-hero" className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="hero-rise mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-primary">{AI_HERO.eyebrow}</p>
            <h1 id="ai-hero" className="hero-rise text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {AI_HERO.h1}
            </h1>
            <p className="hero-rise mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{AI_HERO.lede}</p>
            <div className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className={primaryBtn}>
                Discuss Your AI Project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <a href="#ai-services" className={secondaryBtn}>
                Explore AI Services
              </a>
            </div>
            <p className="mt-5 text-sm text-white/60">
              Prefer to talk?{" "}
              <a href={`tel:${US_PHONE_TEL}`} className={`font-semibold text-white underline underline-offset-4 ${focusRing}`}>
                Call {US_PHONE_DISPLAY}
              </a>
            </p>
          </div>
          <aside aria-label={AI_HERO.panelTitle} className="rounded-3xl border border-white/10 bg-gradient-to-br from-primary/15 via-white/[0.03] to-transparent p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{AI_HERO.panelTitle}</p>
            <ul className="mt-5 space-y-3">
              {AI_HERO.panel.map((item) => (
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
            {AI_NAV.map((item) => (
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

        {/* ── Problems ─────────────────────────────────────────── */}
        <section aria-labelledby="problems-title" id="problems" className="mt-24 scroll-mt-28">
          <SectionHeader id="problems-title" eyebrow={next("Problems")} title={AI_PROBLEMS.title} lede={AI_PROBLEMS.intro} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AI_PROBLEMS.items.map((item) => (
              <li key={item.title} className="border-t border-white/10 pt-5">
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Services ─────────────────────────────────────────── */}
        <section aria-labelledby="ai-services-title" id="ai-services" className="mt-28 scroll-mt-28">
          <SectionHeader
            id="ai-services-title"
            eyebrow={next("Services")}
            title="Our AI Development and Integration Services"
            lede="Nine ways we help businesses use AI, from a first feasibility review to AI features running inside your product."
          />
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {AI_SERVICES.map((service, i) => (
              <li key={service.id} id={service.id} className="scroll-mt-28">
                <article className={`${card} flex h-full flex-col`}>
                  <span className="text-sm font-semibold text-primary" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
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
                </article>
              </li>
            ))}
          </ul>
        </section>

        {/* ── CTA band ─────────────────────────────────────────── */}
        <aside
          aria-label="Talk to us about AI"
          className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-8 sm:px-10 lg:flex-row lg:items-center"
        >
          <p className="max-w-2xl text-lg leading-relaxed text-white/85">
            Have a process you think AI could improve? We&apos;ll assess whether it&apos;s a good fit, and say so if it isn&apos;t.
          </p>
          <Link href="/contact" className={primaryBtn}>
            Get a Project Consultation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </aside>

        {/* ── Use cases ────────────────────────────────────────── */}
        <section aria-labelledby="use-cases-title" id="use-cases" className="mt-28 scroll-mt-28">
          <SectionHeader id="use-cases-title" eyebrow={next("Use cases")} title={AI_USE_CASES.title} lede={AI_USE_CASES.intro} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AI_USE_CASES.items.map((item) => (
              <li key={item.title} className={card}>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Custom vs off-the-shelf ──────────────────────────── */}
        <section aria-labelledby="ai-compare" className="mt-28">
          <SectionHeader id="ai-compare" eyebrow={next("Build or buy")} title={AI_COMPARISON.title} lede={<Rich parts={AI_COMPARISON.intro} />} />
          <div className="overflow-x-auto rounded-2xl border border-white/10" tabIndex={0} role="region" aria-labelledby="ai-compare">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <caption className="sr-only">{AI_COMPARISON.caption}</caption>
              <thead className="bg-white/[0.04]">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold text-white">Factor</th>
                  <th scope="col" className="px-5 py-4 font-semibold text-white">Off-the-shelf AI tools</th>
                  <th scope="col" className="px-5 py-4 font-semibold text-primary">Custom AI development</th>
                </tr>
              </thead>
              <tbody>
                {AI_COMPARISON.rows.map((row) => (
                  <tr key={row.factor} className="border-t border-white/10 align-top">
                    <th scope="row" className="px-5 py-4 font-medium text-white/90">{row.factor}</th>
                    <td className="px-5 py-4 text-white/70">{row.offTheShelf}</td>
                    <td className="px-5 py-4 text-white/85">{row.custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── Process ──────────────────────────────────────────── */}
        <section aria-labelledby="process-title" id="process" className="mt-28 scroll-mt-28">
          <SectionHeader
            id="process-title"
            eyebrow={next("Process")}
            title="Our AI Integration Process"
            lede="Six stages, with a prototype and evaluation before the full build, so you see real results before committing."
          />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AI_PROCESS.map((step, i) => (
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

        {/* ── Technical approach ───────────────────────────────── */}
        <section aria-labelledby="ai-technical" className="mt-28">
          <SectionHeader id="ai-technical" eyebrow={next("Technical approach")} title={AI_TECHNICAL.title} />
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {AI_TECHNICAL.items.map((item) => (
              <li key={item.title} className="border-t border-white/10 pt-6">
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{item.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 max-w-4xl rounded-2xl border border-primary/30 bg-primary/10 p-6">
            <h3 className="text-lg font-semibold text-white">{AI_TECHNICAL.stack.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
              <Rich parts={AI_TECHNICAL.stack.body} />
            </p>
          </div>
        </section>

        {/* ── Security ─────────────────────────────────────────── */}
        <section aria-labelledby="security-title" id="security" className="mt-28 scroll-mt-28">
          <SectionHeader
            id="security-title"
            eyebrow={next("Security")}
            title={AI_SECURITY.title}
            lede="AI features handle real customer and business data, so these safeguards are part of every project."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AI_SECURITY.items.map((item) => (
              <li key={item.title} className={card}>
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Industries ───────────────────────────────────────── */}
        <section aria-labelledby="ai-industries" className="mt-28">
          <SectionHeader
            id="ai-industries"
            eyebrow={next("Industries")}
            title="AI Applications by Industry"
            lede="How AI is typically applied in the industries we serve. Each industry page covers our wider work in that sector."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AI_INDUSTRIES.map((industry) => (
              <li key={industry.href}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-primary/50">
                  <h3 className="text-base font-semibold text-white">{industry.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{industry.body}</p>
                  <Link
                    href={industry.href}
                    className={`mt-auto inline-flex min-h-[44px] items-center gap-2 pt-3 text-sm font-semibold text-white after:absolute after:inset-0 after:rounded-2xl group-hover:text-primary ${focusRing}`}
                  >
                    {industry.title} web development
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Delivered project ────────────────────────────────── */}
        {caseStudy && aiComponent ? (
          <section aria-labelledby="ai-project" className="mt-28">
            <SectionHeader id="ai-project" eyebrow={next("Delivered project")} title="AI in a Delivered Project" />
            <article className={`${card} grid gap-8 lg:grid-cols-[1.1fr_0.9fr]`}>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                  {caseStudy.category} · {caseStudy.location} project
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{caseStudy.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-white/70">{caseStudy.description}</p>
                <Link href={`/case-studies/${caseStudy.slug}`} className={`${primaryBtn} mt-6`}>
                  Read the full case study
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="rounded-2xl border border-primary/30 bg-primary/10 p-6">
                <p className="text-sm font-semibold text-white">The AI component, as documented in the case study</p>
                <p className="mt-3 text-base font-semibold text-primary">{aiComponent.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{aiComponent.description}</p>
              </div>
            </article>
          </section>
        ) : null}

        {/* ── Cost ─────────────────────────────────────────────── */}
        <section aria-labelledby="cost-title" id="cost" className="mt-28 scroll-mt-28">
          <SectionHeader id="cost-title" eyebrow={next("Cost")} title={AI_COST.title} lede={AI_COST.intro} />
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AI_COST.factors.map((factor) => (
              <div key={factor.term} className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <dt className="font-semibold text-white">{factor.term}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-white/70">{factor.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────── */}
        <section aria-labelledby="faqs-title" id="faqs" className="mt-28 scroll-mt-28">
          <SectionHeader id="faqs-title" eyebrow={next("FAQ")} title="AI Development Services FAQs" />
          <div className="max-w-4xl divide-y divide-white/10 border-y border-white/10">
            {AI_FAQS.map((faq) => (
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
          aria-labelledby="ai-cta"
          className="mt-28 rounded-3xl border border-white/10 bg-gradient-to-br from-primary/20 via-white/[0.03] to-transparent px-6 py-14 text-center sm:px-12"
        >
          <h2 id="ai-cta" className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Let&apos;s Find Where AI Can Help Your Business
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Tell us about the process or product you want to improve. We&apos;ll recommend whether AI fits, how to approach it and what it would take.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/contact" className={primaryBtn}>
              Discuss Your AI Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link href="/contact#contact-form" className={secondaryBtn}>
              Get a Project Consultation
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
