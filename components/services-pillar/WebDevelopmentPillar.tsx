// Web development services pillar (/web-development-services). Server
// component: all content and links are in the initial HTML; the FAQ uses
// native <details>, so the page ships no client JavaScript of its own.
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { NAV_GROUPS } from "@/components/nav/navConfig";
import { caseStudies } from "@/data/case-studies";
import {
  CAPABILITIES,
  INDUSTRY_REQUIREMENTS,
  SOLUTIONS,
  TEMPLATE_VS_CUSTOM,
  WDS_CASE_STUDY_SLUGS,
  WDS_COST,
  WDS_DEFINITION,
  WDS_FAQS,
  WDS_HERO,
  WDS_META,
  WDS_PROCESS,
  WDS_STANDARDS,
  WDS_TECH,
  WDS_WHY,
} from "@/data/web-development-pillar";
import { US_PHONE_DISPLAY, US_PHONE_TEL } from "@/lib/seo";
import { PillarBreadcrumb, Rich, SectionHeader, focusRing, inlineLink, primaryBtn, secondaryBtn } from "./primitives";

const industries = NAV_GROUPS.find((g) => g.id === "industries")?.columns.flatMap((c) => c.links) ?? [];
const featuredCaseStudies = WDS_CASE_STUDY_SLUGS.map((slug) => caseStudies.find((c) => c.slug === slug)).filter(
  (c): c is (typeof caseStudies)[number] => Boolean(c),
);

const card = "rounded-2xl border border-white/10 bg-white/[0.03] p-6";

export function WebDevelopmentPillar() {
  return (
    <div className="relative overflow-hidden bg-background text-white">
      <div className="layout-container relative px-4 pb-24 pt-28 sm:px-6 md:px-12 md:pt-32">
        <PillarBreadcrumb current={WDS_META.name} />

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section aria-labelledby="wds-hero" className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="hero-rise mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-primary">{WDS_HERO.eyebrow}</p>
            <h1 id="wds-hero" className="hero-rise text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {WDS_HERO.h1}
            </h1>
            <p className="hero-rise mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{WDS_HERO.lede}</p>
            <div className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className={primaryBtn}>
                Get a Free Consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link href="/case-studies" className={secondaryBtn}>
                View Our Work
              </Link>
            </div>
            <p className="mt-5 text-sm text-white/60">
              Prefer to talk?{" "}
              <a href={`tel:${US_PHONE_TEL}`} className={`font-semibold text-white underline underline-offset-4 ${focusRing}`}>
                Call {US_PHONE_DISPLAY}
              </a>
            </p>
          </div>
          <aside aria-label="What every build includes" className="rounded-3xl border border-white/10 bg-gradient-to-br from-primary/15 via-white/[0.03] to-transparent p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">What every build includes</p>
            <ul className="mt-5 space-y-3">
              {WDS_HERO.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </section>

        {/* ── Definition + template vs custom ──────────────────── */}
        <section aria-labelledby="wds-definition" className="mt-24">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <h2 id="wds-definition" className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              {WDS_DEFINITION.title}
            </h2>
            <div className="space-y-5 text-base leading-relaxed text-white/75 sm:text-lg">
              {WDS_DEFINITION.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WDS_DEFINITION.scope.map((item) => (
              <li key={item.title} className="border-t border-white/10 pt-5">
                <p className="font-semibold text-white">{item.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">{item.body}</p>
              </li>
            ))}
          </ul>

          <div className="mt-14">
            <h3 className="text-2xl font-semibold tracking-tight text-white">{TEMPLATE_VS_CUSTOM.title}</h3>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/70">
              <Rich parts={TEMPLATE_VS_CUSTOM.intro} />
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10" tabIndex={0} role="region" aria-label="Template-based vs. custom web development comparison">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead className="bg-white/[0.04]">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-semibold text-white">Factor</th>
                    <th scope="col" className="px-5 py-4 font-semibold text-white">Template-based</th>
                    <th scope="col" className="px-5 py-4 font-semibold text-primary">Custom</th>
                  </tr>
                </thead>
                <tbody>
                  {TEMPLATE_VS_CUSTOM.rows.map((row) => (
                    <tr key={row.factor} className="border-t border-white/10">
                      <th scope="row" className="px-5 py-4 font-medium text-white/90">{row.factor}</th>
                      <td className="px-5 py-4 text-white/70">{row.template}</td>
                      <td className="px-5 py-4 text-white/85">{row.custom}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── Capabilities ─────────────────────────────────────── */}
        <section aria-labelledby="wds-capabilities" className="mt-28">
          <SectionHeader
            id="wds-capabilities"
            eyebrow="Capabilities"
            title="Our Web Development Capabilities"
            lede="Seven areas of web development, each with a dedicated page covering scope, process and common questions."
          />
          <ul className="grid gap-4 md:grid-cols-2">
            {CAPABILITIES.map((cap, i) => (
              <li key={cap.id} className={`${card} flex flex-col`}>
                <span className="text-sm font-semibold text-primary" aria-hidden="true">
                  {String.fromCharCode(65 + i)}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-white">{cap.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                  <Rich parts={cap.body} />
                </p>
                <ul className="mt-4 space-y-2">
                  {cap.points.map((point) => (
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
          aria-label="Talk to us about your project"
          className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-8 sm:px-10 lg:flex-row lg:items-center"
        >
          <p className="max-w-2xl text-lg leading-relaxed text-white/85">
            Not sure which kind of build you need? Tell us what the site has to do and we&apos;ll recommend an approach.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href="/contact" className={primaryBtn}>
              Discuss Your Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link href="/services" className={secondaryBtn}>
              Explore Our Services
            </Link>
          </div>
        </aside>

        {/* ── Solutions ────────────────────────────────────────── */}
        <section aria-labelledby="wds-solutions" className="mt-28">
          <SectionHeader
            id="wds-solutions"
            eyebrow="Solutions"
            title={SOLUTIONS.title}
            lede={
              <>
                {SOLUTIONS.intro} For the{" "}
                <Link href="/services" className={inlineLink}>
                  wider range of services we offer
                </Link>
                , see our services overview.
              </>
            }
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS.items.map((item) => (
              <li key={item.title} className={card}>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  <Rich parts={item.body} />
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Process ──────────────────────────────────────────── */}
        <section aria-labelledby="wds-process" className="mt-28">
          <SectionHeader
            id="wds-process"
            eyebrow="Process"
            title={WDS_PROCESS.title}
            lede={
              <>
                Five phases with a review point at each one. Our detailed write-up of{" "}
                <Link href="/blogs/our-web-development-process" className={inlineLink}>
                  the eight-stage process behind these phases
                </Link>{" "}
                goes step by step.
              </>
            }
          />
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {WDS_PROCESS.steps.map((step, i) => (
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

        {/* ── Technologies ─────────────────────────────────────── */}
        <section aria-labelledby="wds-tech" className="mt-28">
          <SectionHeader id="wds-tech" eyebrow="Technology" title={WDS_TECH.title} lede={<Rich parts={WDS_TECH.intro} />} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WDS_TECH.groups.map((group) => (
              <li key={group.title} className={card}>
                <h3 className="text-base font-semibold text-white">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) =>
                    item.href ? (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className={`inline-flex min-h-[36px] items-center rounded-full border border-primary/40 px-3 text-xs font-semibold text-white transition-colors hover:bg-primary/15 ${focusRing}`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ) : (
                      <li key={item.label} className="inline-flex min-h-[36px] items-center rounded-full border border-white/10 px-3 text-xs font-medium text-white/70">
                        {item.label}
                      </li>
                    ),
                  )}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Industries ───────────────────────────────────────── */}
        <section aria-labelledby="wds-industries" className="mt-28">
          <SectionHeader
            id="wds-industries"
            eyebrow="Industries"
            title="Industries We Serve"
            lede={
              <>
                Each industry brings its own requirements. Here is what usually shapes the build; see{" "}
                <Link href="/industries" className={inlineLink}>
                  all industries we work with
                </Link>
                .
              </>
            }
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <li key={industry.href}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-primary/50">
                  <h3 className="text-base font-semibold text-white">
                    <Link href={industry.href} className={`after:absolute after:inset-0 after:rounded-2xl group-hover:text-primary ${focusRing}`}>
                      {industry.label} web development
                    </Link>
                  </h3>
                  {INDUSTRY_REQUIREMENTS[industry.href] ? (
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{INDUSTRY_REQUIREMENTS[industry.href]}</p>
                  ) : null}
                </article>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Why choose ───────────────────────────────────────── */}
        <section aria-labelledby="wds-why" className="mt-28">
          <SectionHeader id="wds-why" eyebrow="Why ClickMasters" title={WDS_WHY.title} lede={WDS_WHY.intro} />
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {WDS_WHY.points.map((point) => (
              <li key={point.title} className="border-t border-white/10 pt-6">
                <h3 className="text-base font-semibold text-white">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{point.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Standards ────────────────────────────────────────── */}
        <section aria-labelledby="wds-standards" className="mt-28">
          <SectionHeader id="wds-standards" eyebrow="Standards" title={WDS_STANDARDS.title} lede={<Rich parts={WDS_STANDARDS.intro} />} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WDS_STANDARDS.items.map((item) => (
              <li key={item.title} className={card}>
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{item.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/60">{WDS_STANDARDS.disclaimer}</p>
        </section>

        {/* ── Cost ─────────────────────────────────────────────── */}
        <section aria-labelledby="wds-cost" className="mt-28">
          <SectionHeader id="wds-cost" eyebrow="Cost" title={WDS_COST.title} lede={<Rich parts={WDS_COST.intro} />} />
          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
            <ul className="grid gap-3 sm:grid-cols-2">
              {WDS_COST.factors.map((factor) => (
                <li key={factor} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-sm text-white/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {factor}
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border border-primary/30 bg-primary/10 p-6">
              <h3 className="text-lg font-semibold text-white">{WDS_COST.budgetBox.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">{WDS_COST.budgetBox.body}</p>
              <Link href="/contact" className={`${primaryBtn} mt-6 w-full`}>
                Talk to Our Development Team
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Case studies ─────────────────────────────────────── */}
        <section aria-labelledby="wds-work" className="mt-28">
          <SectionHeader
            id="wds-work"
            eyebrow="Our work"
            title="Web Development Projects and Case Studies"
            lede="Platforms we designed and built for clients in the UK. Results are taken from each published case study."
          />
          <ul className="grid gap-4 lg:grid-cols-3">
            {featuredCaseStudies.map((study) => (
              <li key={study.slug}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-primary/50">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                    {study.category} · {study.location} project
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-white">{study.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{study.description}</p>
                  <ul className="mt-4 space-y-2">
                    {study.results.slice(0, 3).map((result) => (
                      <li key={result} className="flex items-start gap-2.5 text-sm text-white/85">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        {result}
                      </li>
                    ))}
                  </ul>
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
          <div className="mt-8">
            <Link href="/case-studies" className={secondaryBtn}>
              View Our Work
            </Link>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────── */}
        <section aria-labelledby="wds-faq" className="mt-28">
          <SectionHeader id="wds-faq" eyebrow="FAQ" title="Web Development Services FAQs" />
          <div className="max-w-4xl divide-y divide-white/10 border-y border-white/10">
            {WDS_FAQS.map((faq) => (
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
          aria-labelledby="wds-cta"
          className="mt-28 rounded-3xl border border-white/10 bg-gradient-to-br from-primary/20 via-white/[0.03] to-transparent px-6 py-14 text-center sm:px-12"
        >
          <h2 id="wds-cta" className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Ready to Build a Website That Works for Your Business?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Tell us about your goals, timeline and current site. We&apos;ll recommend an approach and send a free estimate.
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
