import Image from "next/image";
import { AppWindow, Server, Sparkles, Zap, LayoutTemplate, ShieldCheck } from "lucide-react";

const CAPABILITIES = [
  {
    n: "01",
    icon: AppWindow,
    t: "Frontend Excellence",
    d: "Modern React, Next.js, and TypeScript — building interfaces that are fast, accessible, and a joy to use.",
  },
  {
    n: "02",
    icon: Server,
    t: "Backend & APIs",
    d: "Robust Node.js services, RESTful APIs, and database architecture that scales with your business.",
  },
  {
    n: "03",
    icon: Sparkles,
    t: "Motion & Interaction",
    d: "Cinematic animations and micro-interactions using GSAP and Framer Motion that elevate user experiences.",
  },
  {
    n: "04",
    icon: Zap,
    t: "Performance First",
    d: "Sub-second load times, Core Web Vitals optimization, and lighthouse scores that dominate.",
  },
  {
    n: "05",
    icon: LayoutTemplate,
    t: "Headless CMS",
    d: "Sanity, Contentful, or Strapi — content management that empowers your team without limitations.",
  },
  {
    n: "06",
    icon: ShieldCheck,
    t: "Full‑Stack Delivery",
    d: "From database to deployment — end-to-end solutions that are secure, monitored, and maintainable.",
  },
];

// Capabilities grid on the left, heading and glass render on the right.
export function ProcessSection() {
  return (
    <section id="process" className="relative bg-background py-20 md:py-28">
      <div className="layout-container grid grid-cols-1 gap-12 px-4 sm:px-6 md:px-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        {/* Right on desktop, first on mobile: heading + image */}
        <div className="lg:order-2">
          <h2 data-reveal className="text-[clamp(2.2rem,1.4rem+3vw,3.4rem)] leading-[1.05] text-ink">
            Web development expertise <em>that delivers.</em>
          </h2>
          <div data-reveal="image" className="relative mt-8 aspect-[16/10] overflow-hidden rounded-lg shadow-[0_40px_80px_-50px_rgb(31_26_22/0.5)]">
            <Image
              src="/images/clients/glass-stack.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              quality={90}
              className="object-cover"
            />
          </div>
        </div>

        {/* Capabilities */}
        <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:order-1">
          {CAPABILITIES.map((c, i) => {
            const Icon = c.icon;
            return (
              <li
                key={c.n}
                data-reveal
                style={{ "--reveal-i": i % 2 } as React.CSSProperties}
                className="border-t border-ink/10 py-6"
              >
                <p className="flex items-center gap-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink-mute">
                  <Icon className="h-4 w-4 text-primary" aria-hidden="true" strokeWidth={1.6} />
                  Capability {c.n}
                </p>
                <h3 className="mt-3 text-xl text-ink sm:text-2xl">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.d}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
