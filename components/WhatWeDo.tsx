import Link from "next/link";
import Image from "next/image";

export function WhatWeDoIntro() {
  return (
    <section
      id="what-we-do"
      className="relative w-full bg-background py-20 sm:py-28"
    >
      <div className="layout-container grid grid-cols-1 items-center gap-12 px-4 sm:px-6 md:px-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-primary">
            What we do
          </p>
          <h2
            data-reveal
            className="text-[clamp(2.2rem,1.4rem+3vw,3.6rem)] leading-[1.05] text-ink"
          >
            Web development services <em>built for growth</em>
          </h2>
          <p data-reveal className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft">
            ClickMasters is a website development company in the USA. We design and build websites, web applications, and eCommerce platforms for startups and growing businesses. Our web development services include custom web development, WordPress and Shopify builds, SaaS platforms, AI-powered tools, and ongoing website support, all handled by our own in-house team of designers and engineers.
          </p>
          <Link
            href="/services"
            className="group mt-8 inline-flex min-h-[3rem] items-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Explore Our Services
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        </div>

        <div
          data-reveal="image"
          className="overflow-hidden rounded-lg shadow-[0_40px_80px_-50px_rgb(31_26_22/0.5)]"
        >
          <Image
            src="/images/clients/glass-panels.png"
            alt=""
            width={1536}
            height={1024}
            sizes="(min-width: 1024px) 50vw, 100vw"
            quality={90}
            className="block aspect-[7/5] h-auto w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
