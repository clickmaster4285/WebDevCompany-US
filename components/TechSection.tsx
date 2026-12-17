import Image from "next/image";

type Tech = { name: string; logo: string };

// The stack, grouped the way buyers think about it.
const STACK: { group: string; items: Tech[] }[] = [
  {
    group: "Frontend development",
    items: [
      { name: "React", logo: "/logos/react-original.svg" },
      { name: "Next.js", logo: "/logos/nextjs-original.svg" },
      { name: "Tailwind", logo: "/logos/tailwindcss-original.svg" },
      { name: "Vue.js", logo: "/logos/vuejs-original.svg" },
      { name: "Angular", logo: "/logos/angularjs-original.svg" },
      { name: "Svelte", logo: "/logos/svelte-original.svg" },
    ],
  },
  {
    group: "Backend development",
    items: [
      { name: "Node.js", logo: "/logos/nodejs-original.svg" },
      { name: "GraphQL", logo: "/logos/graphql-plain.svg" },
    ],
  },
  {
    group: "Databases",
    items: [
      { name: "Postgres", logo: "/logos/postgresql-original.svg" },
      { name: "MongoDB", logo: "/logos/mongodb-original.svg" },
      { name: "Redis", logo: "/logos/redis-original.svg" },
    ],
  },
  {
    group: "Cloud and infrastructure",
    items: [
      { name: "Docker", logo: "/logos/docker-original.svg" },
      { name: "Kubernetes", logo: "/logos/kubernetes-plain.svg" },
      { name: "AWS", logo: "/logos/aws.svg" },
    ],
  },
  {
    group: "Programming languages",
    items: [
      { name: "TypeScript", logo: "/logos/typescript-original.svg" },
      { name: "Python", logo: "/logos/python-original.svg" },
      { name: "Go", logo: "/logos/go-original.svg" },
      { name: "Rust", logo: "/logos/rust-original.svg" },
    ],
  },
  {
    group: "Motion and interface",
    items: [
      { name: "Three.js", logo: "/logos/threejs-original.svg" },
      { name: "GSAP", logo: "/logos/gsap.svg" },
    ],
  },
];

export function TechSection() {
  return (
    <section id="stack" className="relative bg-surface-1 py-20 md:py-28">
      <div className="layout-container px-4 sm:px-6 md:px-10">
        <div data-reveal className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="text-[clamp(2.2rem,1.4rem+3vw,3.6rem)] leading-[1.05] text-ink">
            Powered by a <em>modern stack.</em>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-ink-soft lg:justify-self-end">
            We leverage the best tools in the industry to build scalable, high-performance applications.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {STACK.map(({ group, items }, i) => (
            <div
              key={group}
              data-reveal
              style={{ "--reveal-i": i % 3 } as React.CSSProperties}
              className="border-t border-ink/10 py-6"
            >
              <h3 className="text-xl text-ink">{group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((t) => (
                  <li
                    key={t.name}
                    className="inline-flex items-center gap-2 rounded-md border border-ink/10 bg-background px-2.5 py-1.5 text-xs font-medium text-ink-soft transition-[border-color,translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_8px_16px_-12px_rgb(31_26_22/0.5)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <Image src={t.logo} alt="" width={14} height={14} unoptimized className="h-3.5 w-3.5 object-contain" />
                    {t.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
