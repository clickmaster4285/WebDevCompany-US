import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import { HeroLeadForm } from "./HeroLeadForm";

// Editorial hero: serif headline with a terracotta italic line and intro copy
// on the left, the enquiry form (frosted glass) on the right. The text never moves
// (no entrance or float animation: it is the LCP element and motion behind or
// on it was uncomfortable to read). Only the corner gems sway, and the art
// fades in once on load.
// The form posts to the same CRM as /contact (see lib/leads.ts).
export function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] w-full items-center overflow-hidden bg-background pt-28 pb-16 sm:pt-32 md:pb-20"
    >
      {/* Decorative layer */}
      <div aria-hidden="true" className="art-in pointer-events-none absolute inset-0 -z-10">
        <Image
          src="/images/clients/glass-gem.png"
          alt=""
          width={1536}
          height={864}
          sizes="(min-width: 640px) 360px, 240px"
          quality={90}
          className="float-sway absolute -right-24 top-10 w-56 max-w-none rotate-[8deg] sm:w-72"
        />
        <Image
          src="/images/clients/glass-gem.png"
          alt=""
          width={1536}
          height={864}
          sizes="320px"
          quality={90}
          className="float-sway-late absolute -left-28 top-[62%] hidden w-64 max-w-none -scale-x-100 -rotate-[20deg] md:block"
        />
      </div>

      <div className="layout-container w-full px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          {/* Left: eyebrow, headline, intro, CTAs */}
          <div>
            <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-primary">
              USA web development company
            </p>
            <h1 className="text-[clamp(2.6rem,1.2rem+4vw,4.4rem)] leading-[1.02] text-ink">
              Custom web development that <em>wins US customers</em>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              ClickMasters designs, builds and supports fast, secure websites,
              web applications and online stores for US startups and growing
              companies, with one point of contact from kickoff to launch.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="#work"
                className="inline-flex min-h-[3rem] items-center rounded-md border border-ink/25 bg-surface-1/70 px-6 text-sm font-semibold text-ink transition-colors hover:border-ink/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                See our work
              </Link>
              <a
                href="tel:+13252024074"
                className="inline-flex min-h-[3rem] items-center gap-2 rounded-md px-3 text-sm font-semibold text-ink-soft transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call +1 325 202 4074
              </a>
            </div>
          </div>

          {/* Right: enquiry form on frosted glass, with soft colour behind it to show through */}
          <div className="relative">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-10 -z-10">
            <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-[#D06A40]/45 blur-[70px]" />
            <div className="absolute bottom-6 left-0 h-64 w-64 rounded-full bg-[#E9B48F]/60 blur-[70px]" />
            <div className="absolute left-1/3 top-1/3 h-40 w-40 rounded-full bg-primary/35 blur-[60px]" />
          </div>
          <div className="rounded-2xl border border-white/60 bg-white/[0.12] p-6 shadow-[0_30px_80px_-40px_rgba(31,26,22,0.45),inset_0_1px_0_rgba(255,255,255,0.8)] ring-1 ring-ink/[0.06] backdrop-blur-xl backdrop-saturate-150 sm:p-8">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-primary">Free estimate</p>
            <h2 className="mt-2 text-[1.7rem] leading-tight text-ink">
              Tell us about your <em>project</em>
            </h2>
            <p className="mt-2 mb-6 text-sm text-ink-soft">No obligation. We reply with next steps and a cost estimate.</p>
            <HeroLeadForm />
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
