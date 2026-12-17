"use client";
import Link from "next/link";
import Image from "next/image";
import { Breadcrumb } from "@/components/breadcrumb/Breadcrumb";

type HeroSectionProps = {
  heading: string;
  description: string;
  credibilityBar?: string;
  primaryCTA?: string;
  secondaryCTA?: string;
  socialProof?: string;
};

export function HeroSection({
  heading,
  description,
  primaryCTA,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-surface-2 to-surface-2 text-ink">
      <div className="layout-container px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
          {/* Left Content */}
          <div className="hero-rise max-w-3xl lg:w-1/2">
            <div className="mb-5 self-start">
              <Breadcrumb className="[&_a]:text-white/70 [&_a:hover]:text-white [&_[aria-current]]:text-white/90 [&_svg]:text-white/40" />
            </div>
            <span className="inline-flex items-center rounded-full border border-ink/20 bg-surface-1 px-3 py-1 text-sm font-medium text-ink-soft backdrop-blur">
              Services • Industry expertise
            </span>
            <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              {heading}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="tel:+13252024074"
                  className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
                >
                  Call +1 325 202 4074
                </Link>
                {primaryCTA && (
                  <Link
                    href="/contact"
                    className="rounded-full border border-ink/20 bg-surface-1 px-6 py-3 text-sm font-semibold text-ink-soft transition hover:bg-ink/10"
                  >
                    {primaryCTA}
                  </Link>
                )}
            </div>
          </div>

          {/* Right Image */}
          <div className="hero-reveal hidden lg:block lg:w-5/12">
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-primary/15 blur-3xl"></div>
              <div className="relative aspect-[1408/768] w-full">
                <Image
                  src="/batch9.webp"
                  alt=""
                  width={1200}
                  height={655}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 704px"
                  quality={60}
                  className="h-full w-full rounded-3xl object-cover shadow-2xl shadow-night/50"
                  priority
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}