// Platforms we build on. Plain names, not links: they are tools, not partnerships.
const PARTNERS = [
  { name: "Google", href: "https://developers.google.com/" },
  { name: "HubSpot", href: "https://www.hubspot.com/" },
  { name: "Shopify", href: "https://www.shopify.com/" },
  { name: "Stripe", href: "https://stripe.com/" },
  { name: "Vercel", href: "https://vercel.com/" },
  { name: "Netlify", href: "https://www.netlify.com/" },
  { name: "Cloudflare", href: "https://www.cloudflare.com/" },
  { name: "DigitalOcean", href: "https://www.digitalocean.com/" },
  { name: "Contentful", href: "https://www.contentful.com/" },
  { name: "Sanity", href: "https://www.sanity.io/" },
  { name: "Storyblok", href: "https://www.storyblok.com/" },
  { name: "Algolia", href: "https://www.algolia.com/" },
  { name: "Supabase", href: "https://supabase.com/" },
];

export function Partners() {

  return (
    <section className="relative z-10 border-y border-ink/5 bg-surface-1 px-4 py-7 sm:px-6" aria-label="Tools we build with">
      <div className="layout-container" data-reveal="fade">
        <p className="pb-4 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink-mute">
          Tools we build with
        </p>
        <div
          className="relative overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div
            className="marquee-track flex w-max items-center will-change-transform"
            style={{ "--marquee-duration": "40s" } as React.CSSProperties}
          >
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12 md:gap-16 md:pr-16"
                aria-hidden={copy === 1 ? true : undefined}
              >
                {PARTNERS.map((partner) => (
                  <li
                    key={partner.name}
                    className="shrink-0 text-sm font-medium text-ink-soft"
                  >
                    {partner.name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
