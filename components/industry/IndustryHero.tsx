"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/breadcrumb/Breadcrumb";

/* ------------------------------------------------------------------ */
// Types
/* ------------------------------------------------------------------ */

interface IndustryHeroProps {
  data: {
    heading: string;
    subheading: string;
    credibilityBar: string[];
    primaryCTA: string;
    secondaryCTA: string;
    socialProof: string;
  };
}

/* ------------------------------------------------------------------ */
// Component
/* ------------------------------------------------------------------ */

export function IndustryHero({ data }: IndustryHeroProps) {
  return (
    <section className="relative overflow-hidden bg-background px-0 py-16 pt-20 sm:py-20 md:py-24 lg:py-28 lg:pt-32">
      {/* Ambient glow effects */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute right-0 top-0 h-[31.25rem] w-[31.25rem] md:h-[43.75rem] md:w-[43.75rem] rounded-full bg-violet/[0.05] blur-[120px] md:blur-[150px]" />
        <div className="absolute bottom-0 left-0 h-[18.75rem] w-[18.75rem] md:h-[31.25rem] md:w-[31.25rem] rounded-full bg-violet/[0.03] blur-[100px] md:blur-[120px]" />
      </div>

      {/* Grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.012]"
        style={{
          backgroundImage: `linear-gradient(rgba(31,26,22,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(31,26,22,0.05) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div
        className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-10 md:px-8 lg:gap-12 lg:px-8"
      >
        {/* ===== LEFT COLUMN — Content ===== */}
        <div className="flex min-w-0 flex-col pt-2 md:pt-6 lg:pt-8">
          <div className="hero-rise mb-5 self-start">
            <Breadcrumb customLabels={{ industries: "Industries" }} />
          </div>

          <h1
            className="hero-rise text-3xl font-bold leading-[1.1] tracking-tight text-ink sm:text-4xl md:text-5xl lg:text-6xl text-balance"
          >
            {data.heading}
          </h1>

          <p
            className="hero-rise mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg md:text-xl"
          >
            {data.subheading}
          </p>

          <div
            className="hero-rise mt-6 flex flex-wrap gap-2.5"
          >
            {data.credibilityBar.map((item, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-surface-1/40 px-3 py-1.5 text-sm text-ink-soft backdrop-blur-sm transition-colors hover:border-violet/30 hover:bg-violet/5"
              >
                <CheckCircle className="h-3.5 w-3.5 text-violet" />
                {item}
              </span>
            ))}
          </div>

          <div
            className="hero-rise mt-8 flex flex-wrap gap-3 md:mt-10"
          >
            <Link
              href="/contact"
              className="group relative inline-flex min-h-[2.75rem] items-center gap-2 overflow-hidden rounded-full bg-violet px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet/25 transition-all hover:bg-violet/90 hover:shadow-xl hover:shadow-violet/30 active:scale-[0.98] sm:px-8 sm:py-4 sm:text-base"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-ink/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              {data.primaryCTA}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#overview"
              className="group inline-flex min-h-[2.75rem] items-center gap-2 rounded-full border border-border/60 bg-surface-1/40 px-6 py-3.5 text-sm font-semibold text-ink-soft backdrop-blur-md transition-all hover:border-violet/40 hover:bg-violet/5 hover:text-ink active:scale-[0.98] sm:px-8 sm:py-4 sm:text-base"
            >
              {data.secondaryCTA}
            </Link>
          </div>
        </div>

        {/* ===== RIGHT COLUMN — Image ===== */}
        <div
          className="hero-reveal relative flex w-full items-center justify-center lg:justify-end"
        >
          {/* Glow behind image */}
          <div className="absolute -inset-4 md:-inset-8 rounded-full bg-violet/10 blur-[50px] md:blur-[70px]" />

          <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-border/60 bg-surface-1/40 shadow-2xl backdrop-blur-sm md:rounded-3xl">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="/foridustryherosection.webp"
                alt=""
                width={1024}
                height={1536}
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 512px"
                quality={60}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                priority
                fetchPriority="high"
              />
            </div>
            <div className="absolute inset-0 rounded-2xl md:rounded-3xl ring-1 ring-inset ring-border/60" />
          </div>
        </div>
      </div>
    </section>
  );
}