import Image from "next/image";
import Link from "next/link";

const STACK_HINT = ["React", "Next.js", "TypeScript", "Node.js"];

// Closing CTA: centred headline over a faint glass gem, one button to the
// contact page (which holds the enquiry form).
export function CtaSection() {
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-surface-1 py-24 md:py-32">
      <Image
        src="/images/clients/glass-gem.png"
        alt=""
        width={1536}
        height={864}
        sizes="(min-width: 640px) 700px, 90vw"
        quality={90}
        className="float-sway pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[min(90vw,35rem)] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-25"
      />
      <div className="layout-container px-4 text-center sm:px-6 md:px-10">
        <h2 data-reveal className="mx-auto max-w-4xl text-[clamp(2.4rem,1.4rem+4vw,4.5rem)] leading-[1.05] text-ink">
          Tell us about your project. <em>Get a plan and a free estimate.</em>
        </h2>
        <ul data-reveal="fade" className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 text-xs text-ink-mute" aria-label="Technologies we build with">
          {STACK_HINT.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <Link
          href="/contact"
          data-reveal
          className="group mt-8 inline-flex min-h-[3rem] items-center gap-2 rounded-md bg-primary px-7 text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-1"
        >
          Get a free estimate
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      </div>
    </section>
  );
}
