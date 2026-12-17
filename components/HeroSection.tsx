import Link from "next/link";
import Image from "next/image";

// Editorial hero: serif headline with a terracotta italic line, glass-cube
// artwork behind the centre, intro copy on the right. The text never moves
// (no entrance or float animation: it is the LCP element and motion behind or
// on it was uncomfortable to read). Only the corner gems sway, and the art
// fades in once on load.
// "Get a free estimate" goes to the contact page, which holds the enquiry form.
export function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] w-full items-center overflow-hidden bg-background pt-28 pb-16 sm:pt-32 md:pb-20"
    >
      {/* Decorative layer */}
      <div aria-hidden="true" className="art-in pointer-events-none absolute inset-0 -z-10">
        <Image
          src="/images/clients/glass-cube-chain.png"
          alt=""
          width={1448}
          height={1086}
          priority
          sizes="(min-width: 1024px) 60vw, 130vw"
          quality={90}
          className="absolute left-[54%] top-[54%] w-[min(130vw,46rem)] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-30 saturate-[0.8] sm:opacity-45 lg:opacity-[0.55]"
        />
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
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-start">
          {/* Left: eyebrow, headline, CTAs */}
          <div>
            <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-primary">
              USA web development company
            </p>
            <h1 className="text-[clamp(2.6rem,1.2rem+4vw,4.4rem)] leading-[1.02] text-ink">
              Custom web development that <em>wins US customers</em>
            </h1>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex min-h-[3rem] items-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Get a free estimate
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
              <Link
                href="#work"
                className="inline-flex min-h-[3rem] items-center rounded-md border border-ink/25 bg-surface-1/70 px-6 text-sm font-semibold text-ink transition-colors hover:border-ink/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                See our work
              </Link>
            </div>
          </div>

          {/* Right: intro + phone */}
          <div className="lg:pt-24 lg:text-right">
            <p className="text-base leading-relaxed text-ink-soft lg:ml-auto lg:max-w-sm">
              ClickMasters designs, builds and supports fast, secure websites,
              web applications and online stores for US startups and growing
              companies, with one point of contact from kickoff to launch.
            </p>
            <p className="mt-6 text-sm text-ink-mute">
              Prefer to talk?{" "}
              <a
                href="tel:+13252024074"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                Call +1 325 202 4074
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
