import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import { Breadcrumb } from "@/components/breadcrumb/Breadcrumb";

export interface HeroData {
  heading: string;
  subheading: string;
  primaryCTA: string;
  secondaryCTA: string;
  primaryCTALink?: string;
  secondaryCTALink?: string;
  socialProof?: string;
}

interface HeroSectionProps {
  data: HeroData;
  slug?: string;
  breadcrumbLabel?: string;
  /** Kept for compatibility with existing callers; no longer rendered. */
  showSocial?: boolean;
  socialLinks?: { github?: string; linkedin?: string; email?: string };
  rightImage?: string;
  rightVisual?: "tech" | "image";
}

const EYEBROWS: Record<string, string> = {
  "web-development-services": "Web development",
  "enterprise-web-development": "Enterprise web development",
  "saas-development": "SaaS development",
  "ecommerce-development": "eCommerce development",
  "shopify-development": "Shopify development",
  "wordpress-development": "WordPress development",
  "web-design-services": "Web design",
  "custom-web-development": "Custom web development",
  "web-application-development": "Web applications",
  "shopify-plus-development": "Shopify Plus",
  "woocommerce-development": "WooCommerce",
  "magento-development": "Magento",
  "headless-commerce-development": "Headless commerce",
  "cms-development": "CMS development",
  "ai-web-development": "AI web development",
  "ai-chatbot-development": "AI chatbots",
  "api-development": "API development",
  "website-redesign-services": "Website redesign",
  "website-speed-optimization": "Speed optimization",
  "website-maintenance-services": "Maintenance & support",
  "full-stack-development": "Full-stack development",
};

const INCLUDED = [
  "Responsive, mobile-first front end",
  "Secure, scalable back end and hosting",
  "Technical SEO foundations",
  "Core Web Vitals performance checks",
  "Accessibility testing",
  "Analytics and conversion tracking",
  "Documentation and code you own",
];

/** Splits the heading so its last two words can take the italic accent. */
function splitHeading(heading: string): [string, string] {
  const words = heading.trim().split(/\s+/).filter(Boolean);
  if (words.length < 4) return ["", words.join(" ")];
  return [words.slice(0, -2).join(" "), words.slice(-2).join(" ")];
}

/**
 * Service page hero: breadcrumb, eyebrow, serif headline, intro and CTAs on
 * the left; a card of what every project includes on the right. Static (no
 * motion on the text) to match the rest of the site.
 */
export function HeroSection({ data, slug, breadcrumbLabel, rightImage, rightVisual }: HeroSectionProps) {
  const eyebrow = (slug && EYEBROWS[slug]) || "Web development services";
  const [lead, accent] = splitHeading(data.heading);

  return (
    <section className="relative isolate overflow-hidden bg-background pb-16 pt-28 sm:pt-32 md:pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-primary/[0.07] blur-[120px]" />

      <div className="layout-container grid grid-cols-1 items-center gap-12 px-4 sm:px-6 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        {/* Left */}
        <div className="min-w-0">
          {slug && breadcrumbLabel && (
            <Breadcrumb className="mb-6" customLabels={{ services: "Services", [slug]: breadcrumbLabel }} />
          )}

          <p className="text-eyebrow mb-5">{eyebrow}</p>

          <h1 className="text-[clamp(2.4rem,1.3rem+3.2vw,4rem)] leading-[1.06] tracking-tight text-ink">
            {lead && <>{lead} </>}
            <em>{accent}</em>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{data.subheading}</p>

          <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href={data.primaryCTALink ?? "/contact"}
              className="group inline-flex min-h-[3rem] items-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-hover sm:text-base"
            >
              {data.primaryCTA}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            {data.secondaryCTA && (
              <Link
                href={data.secondaryCTALink ?? "/contact"}
                className="inline-flex min-h-[3rem] items-center rounded-md border border-ink/20 px-6 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary sm:text-base"
              >
                {data.secondaryCTA}
              </Link>
            )}
          </div>

          <p className="mt-6 text-sm text-ink-mute">
            Prefer to talk?{" "}
            <a href="tel:+13252024074" className="font-semibold text-ink underline underline-offset-4 hover:text-primary">
              Call +1 325 202 4074
            </a>
          </p>
        </div>

        {/* Right */}
        <div className="relative">
          <Image
            src={rightVisual === "image" && rightImage ? rightImage : "/images/clients/glass-gem.png"}
            alt=""
            aria-hidden="true"
            width={900}
            height={900}
            quality={90}
            sizes="(min-width: 1024px) 30vw, 70vw"
            className="float-sway pointer-events-none absolute -right-10 -top-20 -z-10 w-[min(45vw,15rem)] opacity-90"
          />
          <div className="rounded-2xl border border-ink/10 bg-surface-1/85 p-7 shadow-[0_30px_70px_-40px_rgba(31,26,22,0.45)] backdrop-blur-sm sm:p-8">
            <p className="text-eyebrow">Included with every project</p>
            <ul className="mt-5 space-y-3.5">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.95rem] text-ink">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-3 w-3" aria-hidden="true" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex items-center gap-3 border-t border-ink/10 pt-5 text-sm text-ink-soft">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-night text-white">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                One team from discovery to launch.{" "}
                <Link href="/contact" className="font-semibold text-primary hover:underline">
                  Get a free estimate
                </Link>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
