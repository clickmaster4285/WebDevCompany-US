"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Trophy,
  Users,
  Eye,
  Radio,
  Clock,
  Cpu,
} from "lucide-react";

// Reasons: content from the brief, each with an icon
const REASONS = [
  {
    code: "CHK—01",
    icon: Trophy,
    title: "Proven results",
    desc: "Published project outcomes are in the case studies.",
  },
  {
    code: "CHK—02",
    icon: Users,
    title: "Experienced team",
    desc: "Every project is led by developers with 5+ years of real-world experience.",
  },
  {
    code: "CHK—03",
    icon: Eye,
    title: "Full transparency",
    desc: "Clear milestones, clear timelines, and no hidden costs.",
  },
  {
    code: "CHK—04",
    icon: Radio,
    title: "One point of contact",
    desc: "A single point of contact from start to finish, even after launch.",
  },
  {
    code: "CHK—05",
    icon: Clock,
    title: "Your time zone",
    desc: "Teams that work in your time zone and understand US business needs.",
  },
  {
    code: "CHK—06",
    icon: Cpu,
    title: "Modern stack",
    desc: "We always use modern, reliable technology — never outdated tools.",
  },
];

export function WhyChooseSection() {
  return (
    <section id="why-us" className="on-dark relative bg-night py-20 md:py-28">
      <div className="layout-container px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          {/* Left: heading, CTAs, sculpture */}
          <div>
            <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-ink-soft">
              Why ClickMasters
            </p>
            <h2 data-reveal className="text-[clamp(2.2rem,1.4rem+3vw,3.6rem)] leading-[1.05] text-ink">
              Why choose <em className="accent-plain">ClickMasters</em>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft">
              As a web development services company, we bring together design and engineering to build things that actually work well for your users.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                href="/contact"
                className="inline-flex min-h-[3rem] items-center justify-center rounded-md bg-[#B4471F] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#C9552A] focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-night"
              >
                Get a free estimate
              </Link>
              <Link
                href="/case-studies"
                className="text-sm font-semibold text-ink underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                Read our case studies
              </Link>
            </div>

            <div data-reveal="image" className="relative mt-10 aspect-[16/9] overflow-hidden rounded-lg">
              <Image
                src="/images/clients/glass-infinity-dark.png"
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                quality={90}
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: six reasons in a two-column grid */}
          <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:self-center">
            {REASONS.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <li
                  key={reason.code}
                  data-reveal
                  style={{ "--reveal-i": index % 2 } as React.CSSProperties}
                  className="border-t border-ink/15 py-7"
                >
                  <Icon className="h-5 w-5 text-ink-soft" aria-hidden="true" strokeWidth={1.5} />
                  <h3 className="mt-4 text-xl text-ink sm:text-2xl">{reason.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-mute">{reason.desc}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
