// Shared building blocks for the service hub (/services) and the web development
// pillar (/web-development-services). Server-only: no client JavaScript.
import Link from "next/link";
import type { RichText } from "@/data/services-pillar";

export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
export const primaryBtn = `group inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary/85 ${focusRing}`;
export const secondaryBtn = `inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-full border border-ink/20 px-6 text-sm font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-ink/5 ${focusRing}`;
export const inlineLink = `font-semibold text-primary underline-offset-4 hover:underline ${focusRing}`;

/** Renders text with inline links: strings as text, objects as links. */
export function Rich({ parts }: { parts: RichText }) {
  return (
    <>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          part
        ) : (
          <Link key={i} href={part.href} className={inlineLink}>
            {part.text}
          </Link>
        ),
      )}
    </>
  );
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  lede,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lede?: React.ReactNode;
}) {
  return (
    <header className="mb-10 max-w-3xl">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-bold tracking-tight text-ink text-balance sm:text-4xl">
        {title}
      </h2>
      {lede ? <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">{lede}</p> : null}
    </header>
  );
}

/** Visible Home › Services › {page} breadcrumb, mirroring the BreadcrumbList JSON-LD. */
export function PillarBreadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-mute">
        <li>
          <Link href="/" className={`hover:text-ink ${focusRing}`}>
            Home
          </Link>
        </li>
        <li aria-hidden="true">›</li>
        <li>
          <Link href="/services" className={`hover:text-ink ${focusRing}`}>
            Services
          </Link>
        </li>
        <li aria-hidden="true">›</li>
        <li aria-current="page" className="text-ink">
          {current}
        </li>
      </ol>
    </nav>
  );
}
