import Image from "next/image";
import Link from "next/link";
const PROJECTS = [
  {
    name: "PropTech portfolio platform",
    industry: "PropTech",
    img: "/assets/casestudy/proptech.jpg",
    href: "/case-studies/proptech-build-to-rent-portfolio-management",
    desc: "Portfolio management platform for a UK build-to-rent landlord. Scope and stated outcomes are in the project write-up.",
    tech: ["React", "Node.js/Fastify", "PostgreSQL"],
  },
  {
    name: "FinTech wealth platform",
    industry: "FinTech",
    img: "/assets/casestudy/fintech.jpg",
    href: "/case-studies/fintech-wealth-management-platform",
    desc: "Wealth management platform for a UK discretionary investment manager. Scope and stated outcomes are in the project write-up.",
    tech: ["React", "Node.js/Fastify", "PostgreSQL"],
  },
  {
    name: "Housing allocations platform",
    industry: "GovTech",
    img: "/assets/casestudy/govtech.jpg",
    href: "/case-studies/govtech-housing-allocations-platform",
    desc: "Housing allocations platform for a UK district council. Scope and stated outcomes are in the project write-up.",
    tech: ["React", "GOV.UK Design System", "Node.js/Fastify"],
  },
  {
    name: "Frailty assessment tool",
    industry: "HealthTech",
    img: "/assets/casestudy/healthtech.jpg",
    href: "/case-studies/healthtech-frailty-assessment-tool",
    desc: "Frailty assessment tool for an NHS community trust. Scope and stated outcomes are in the project write-up.",
    tech: ["React", "Node.js/Fastify", "PostgreSQL"],
  },
  {
    name: "Fashion marketplace",
    industry: "eCommerce",
    img: "/assets/casestudy/ecommerce.jpg",
    href: "/case-studies/ecommerce-fashion-marketplace-platform",
    desc: "Multi-brand marketplace for a UK retailer. Scope and stated outcomes are in the project write-up.",
    tech: ["Next.js", "React", "Shopify Plus"],
  },
];

// Case studies as a card grid on a dark band: three cards, then two wider.
export function WorkSection() {
  return (
    <section id="work" className="on-dark relative bg-night py-20 md:py-28">
      <div className="layout-container px-4 sm:px-6 md:px-10">
        <h2 data-reveal className="max-w-3xl text-[clamp(2.2rem,1.4rem+3vw,3.6rem)] leading-[1.08] text-ink">
          Recent products we&apos;ve shaped, <em className="accent-plain">shipped and scaled.</em>
        </h2>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {PROJECTS.map((p, i) => {
            const wide = i >= 3;
            return (
              <li
                key={p.href}
                data-reveal
                style={{ "--reveal-i": wide ? i - 3 : i } as React.CSSProperties}
                className={wide ? "lg:col-span-3" : "lg:col-span-2"}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-lg bg-surface-1 ring-1 ring-ink/10 transition-shadow duration-300 hover:ring-ink/25">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={p.img}
                      alt={p.name}
                      fill
                      loading="lazy"
                      quality={90}
                      sizes={wide ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 34vw, 100vw"}
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-xs font-medium text-ink-mute">
                      {String(i + 1).padStart(2, "0")} / {p.industry}
                    </p>
                    <h3 className="mt-2 text-xl text-ink sm:text-2xl">
                      <Link href={p.href} className="hover:underline hover:underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink">
                        {p.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-mute">{p.desc}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {p.tech.map((t) => (
                        <li key={t} className="rounded border border-ink/15 px-2 py-1 text-[0.7rem] text-ink-soft">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={p.href}
                      className="mt-auto pt-5 text-sm font-semibold text-ink hover:underline hover:underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                    >
                      Read the write-up<span className="sr-only">: {p.name}</span>
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
