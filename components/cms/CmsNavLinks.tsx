"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { NavLink } from "@/lib/cms/navigation";
import { useCmsNav } from "./CmsNavContext";

// ERP header/footer navigation (A1), rendered with the site's own Nav/Footer
// styles. Each renders nothing when the ERP has no menu (or is down), so the
// Nav and Footer look exactly as before.

function NavAnchor({
  link,
  className,
  onClick,
  children,
}: {
  link: NavLink;
  className: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const external = /^(https?:|mailto:|tel:)/i.test(link.href);
  const extra = link.target
    ? { target: link.target, rel: "noopener noreferrer" }
    : {};
  return external || link.href.startsWith("#") ? (
    <a href={link.href} className={className} onClick={onClick} {...extra}>
      {children}
    </a>
  ) : (
    <Link href={link.href} className={className} onClick={onClick} {...extra}>
      {children}
    </Link>
  );
}

// Matches the Nav's own top-level items (dark header).
const DESKTOP_LINK =
  "rounded-full px-3.5 text-sm font-semibold text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink min-h-[2.75rem] min-w-[2.75rem] flex items-center justify-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** Extra top-level items for the desktop Nav (children open on hover/focus). */
export function CmsHeaderLinks() {
  const groups = useCmsNav().header;
  if (groups.length === 0) return null;

  return (
    <>
      {groups.map((group) =>
        group.items.length === 0 ? (
          <li key={`${group.href}-${group.label}`}>
            <NavAnchor link={group} className={DESKTOP_LINK}>
              {group.label}
            </NavAnchor>
          </li>
        ) : (
          <li key={`${group.href}-${group.label}`} className="group relative">
            <NavAnchor link={group} className={DESKTOP_LINK}>
              {group.label}
              <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
            </NavAnchor>
            <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="min-w-[13.75rem] rounded-2xl border border-ink/10 bg-surface-1 p-2 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
                {group.items.map((item) => (
                  <li key={`${item.href}-${item.label}`}>
                    <NavAnchor
                      link={item}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink"
                    >
                      {item.label}
                    </NavAnchor>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ),
      )}
    </>
  );
}

/** Extra items for the mobile menu (children flattened under their parent). */
export function CmsMobileLinks({ onNavigate }: { onNavigate: () => void }) {
  const groups = useCmsNav().header;
  if (groups.length === 0) return null;

  const links = groups.flatMap((group) =>
    group.href === "#" ? group.items : [group, ...group.items],
  );
  return (
    <>
      {links.map((link) => (
        <li key={`${link.href}-${link.label}`}>
          <NavAnchor
            link={link}
            onClick={onNavigate}
            className="flex min-h-[3.25rem] items-center justify-between rounded-xl px-4 text-base font-semibold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {link.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </NavAnchor>
        </li>
      ))}
    </>
  );
}

/** ERP footer columns, styled like the Footer's own columns. */
export function CmsFooterColumns() {
  const columns = useCmsNav().footer;
  if (columns.length === 0) return null;

  return (
    <div className="mt-12 grid grid-cols-2 gap-10 border-t border-ink/10 pt-10 md:grid-cols-4">
      {columns.map((col) => (
        <div key={col.title}>
          <div className="text-xs uppercase tracking-widest text-ink-mute">
            {col.title}
          </div>
          <ul className="mt-5 space-y-3 text-sm text-ink-soft">
            {col.links.map((link) => (
              <li key={`${link.href}-${link.label}`} className="break-words">
                <NavAnchor
                  link={link}
                  className="transition-all duration-300 ease-out hover:text-primary"
                >
                  {link.label}
                </NavAnchor>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
