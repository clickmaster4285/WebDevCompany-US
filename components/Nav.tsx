"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, Phone, X } from "lucide-react";
import { CmsHeaderLinks, CmsMobileLinks } from "@/components/cms/CmsNavLinks";
import {
  NAV_CTA,
  NAV_GROUPS,
  NAV_PHONE,
  isGroupActive,
  isPathActive,
  type NavGroup,
  type NavLinkItem,
} from "@/components/nav/navConfig";
import { navIcon } from "@/components/nav/navIcons";

// Disclosure navigation (not an ARIA "menu"): each top-level item is a
// <button aria-expanded> that shows a panel of ordinary links. Panels stay in
// the server HTML (hidden with `inert`), so every URL is crawlable without JS.

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";


export function Nav() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [openId, setOpenIdState] = useState<string | null>(null);
  // Mirrors openId synchronously: hover and click can fire in the same frame,
  // before a re-render, and must see each other's change.
  const openRef = useRef<string | null>(null);
  const setOpenId = (id: string | null) => {
    openRef.current = id;
    setOpenIdState(id);
  };
  useEffect(() => {
    openRef.current = openId;
  }, [openId]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedByHover = useRef(false);

  const [mobileSection, setMobileSection] = useState<string | null>(null);

  // Close everything after navigation (also covers back/forward). Done during
  // render, React's pattern for resetting state when a prop changes.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpenIdState(null);
    setMobileOpen(false);
  }

  const toggleMobile = () => {
    if (!mobileOpen) {
      // Open the section the visitor is in.
      setMobileSection(NAV_GROUPS.find((g) => isGroupActive(pathname, g))?.id ?? null);
    }
    setMobileOpen(!mobileOpen);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Click or tap outside the desktop nav closes an open panel.
  useEffect(() => {
    if (!openId) return;
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenId(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openId]);

  // Mobile menu: lock background scroll, Escape closes and returns focus.
  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        document.getElementById("mobile-menu-button")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const clearHoverTimer = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  };

  const onItemPointerEnter = (id: string) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearHoverTimer();
    if (openRef.current !== id) openedByHover.current = true;
    setOpenId(id);
  };

  const onItemPointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearHoverTimer();
    hoverTimer.current = setTimeout(() => {
      openedByHover.current = false;
      setOpenId(null);
    }, 160);
  };

  // Click, Enter and Space all arrive here (native <button>).
  const onTriggerClick = (id: string) => {
    if (openRef.current === id && openedByHover.current) {
      // Opened by hovering: the click confirms it rather than closing it.
      openedByHover.current = false;
      return;
    }
    openedByHover.current = false;
    setOpenId(openRef.current === id ? null : id);
  };

  const onItemKeyDown = (id: string) => (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && openRef.current === id) {
      e.stopPropagation();
      setOpenId(null);
      document.getElementById(`nav-trigger-${id}`)?.focus();
    }
  };

  // Keyboard focus leaving an item closes its panel.
  const onItemBlur = (e: React.FocusEvent<HTMLLIElement>) => {
    const next = e.relatedTarget as Node | null;
    if (!next || !e.currentTarget.contains(next)) {
      if (openRef.current && e.currentTarget.dataset.id === openRef.current) setOpenId(null);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[padding,background-color,box-shadow] duration-300 ${
          scrolled
            ? "bg-background/90 shadow-[0_1px_0_rgba(31,26,22,0.08)] backdrop-blur-md"
            : "bg-transparent lg:py-1"
        }`}
      >
        <div className="layout-container px-4 sm:px-6 md:px-10">
          <nav
            ref={navRef}
            aria-label="Main"
            className="relative flex h-16 items-center justify-between gap-4 px-0 lg:h-[68px]"
          >
            <Link
              href="/"
              prefetch={false}
              aria-label="ClickMasters home"
              aria-current={pathname === "/" ? "page" : undefined}
              className={`flex shrink-0 items-center rounded-lg ${FOCUS_RING}`}
            >
              <Image
                src="/logo.webp"
                alt="ClickMasters"
                width={256}
                height={51}
                priority
                className="h-7 w-auto object-contain brightness-0 lg:h-[28px]"
              />
            </Link>

            {/* Desktop navigation */}
            <ul className="hidden items-center gap-0.5 lg:flex">
              {NAV_GROUPS.map((group) => {
                const open = openId === group.id;
                const active = isGroupActive(pathname, group);
                const panelId = `nav-panel-${group.id}`;
                return (
                  <li
                    key={group.id}
                    data-id={group.id}
                    className="static"
                    onPointerEnter={onItemPointerEnter(group.id)}
                    onPointerLeave={onItemPointerLeave}
                    onKeyDown={onItemKeyDown(group.id)}
                    onBlur={onItemBlur}
                  >
                    {group.labelIsLink ? (
                      <div
                        className={`relative flex items-center rounded-full transition-colors ${
                          open ? "bg-surface-1" : "hover:bg-ink/5"
                        }`}
                      >
                        <Link
                          href={group.overview.href}
                          prefetch={false}
                          aria-current={pathname === group.overview.href ? "page" : undefined}
                          className={`relative inline-flex min-h-[36px] items-center whitespace-nowrap rounded-full pl-[12px] pr-[2px] text-[15px] font-medium transition-colors xl:pl-[14px] ${FOCUS_RING} ${
                            open || active ? "text-ink" : "text-ink-soft hover:text-ink"
                          }`}
                        >
                          {group.label}
                          {active && pathname !== group.overview.href && (
                            <span className="sr-only"> (current section)</span>
                          )}
                        </Link>
                        <button
                          id={`nav-trigger-${group.id}`}
                          type="button"
                          aria-expanded={open}
                          aria-controls={panelId}
                          aria-label={`${group.label} menu`}
                          onClick={() => onTriggerClick(group.id)}
                          className={`inline-flex min-h-[36px] min-w-[26px] items-center justify-center rounded-full pr-[8px] transition-colors ${FOCUS_RING} ${
                            open || active ? "text-ink" : "text-ink-soft hover:text-ink"
                          }`}
                        >
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-[14px] w-[14px] transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
                          />
                        </button>
                        {active && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-[12px] bottom-[2px] h-[2px] rounded-full bg-primary"
                          />
                        )}
                      </div>
                    ) : (
                      <button
                        id={`nav-trigger-${group.id}`}
                        type="button"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => onTriggerClick(group.id)}
                        className={`relative inline-flex min-h-[36px] items-center gap-[4px] whitespace-nowrap rounded-full px-[12px] text-[15px] font-medium transition-colors xl:px-[14px] ${FOCUS_RING} ${
                          open || active ? "text-ink" : "text-ink-soft hover:text-ink"
                        } ${open ? "bg-surface-1" : "hover:bg-ink/5"}`}
                      >
                        {group.label}
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-[14px] w-[14px] transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
                        />
                        {active && (
                          <>
                            <span className="sr-only"> (current section)</span>
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-[12px] bottom-[2px] h-[2px] rounded-full bg-primary"
                            />
                          </>
                        )}
                      </button>
                    )}

                    <DesktopPanel group={group} open={open} panelId={panelId} pathname={pathname} />
                  </li>
                );
              })}
              {/* ERP header navigation (renders nothing when the ERP has none) */}
              <CmsHeaderLinks />
            </ul>

            <div className="hidden items-center gap-[12px] lg:flex">
              <a
                href={NAV_PHONE.href}
                className={`hidden items-center gap-[6px] rounded-full px-[8px] text-[15px] font-medium text-ink-soft hover:text-ink 2xl:inline-flex min-h-[36px] ${FOCUS_RING}`}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {NAV_PHONE.display}
              </a>
              <Link
                href={NAV_CTA.href}
                className={`group inline-flex min-h-[40px] items-center gap-[6px] whitespace-nowrap rounded-md bg-primary px-[18px] text-[15px] font-semibold text-white xl:px-[18px] transition-colors hover:bg-primary-hover ${FOCUS_RING}`}
              >
                {NAV_CTA.label}
                <ArrowRight className="h-[15px] w-[15px] transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              id="mobile-menu-button"
              type="button"
              onClick={toggleMobile}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={`inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 bg-surface-1 text-ink lg:hidden ${FOCUS_RING}`}
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </nav>

          <MobileMenu
            open={mobileOpen}
            pathname={pathname}
            expanded={mobileSection}
            setExpanded={setMobileSection}
            onNavigate={() => setMobileOpen(false)}
          />
        </div>
      </header>

      {/* Mobile action bar: contact is always one tap away (the open menu has its own) */}
      <div
        hidden={mobileOpen}
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-ink/10 bg-background/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden"
      >
        <a
          href={NAV_PHONE.href}
          className={`flex min-h-[3rem] items-center justify-center gap-2 rounded-md border border-ink/25 text-sm font-semibold text-ink ${FOCUS_RING}`}
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call
        </a>
        <Link
          href={NAV_CTA.href}
          className={`flex min-h-[3rem] items-center justify-center rounded-md bg-primary text-sm font-semibold text-white ${FOCUS_RING}`}
        >
          Get a quote
        </Link>
      </div>
    </>
  );
}

type PanelItem = {
  key: string;
  label: string;
  /** Present when the left-hand item is itself a page. */
  href?: string;
  description: string;
  /** The item's own description, without the group fallback. */
  ownDescription?: string;
  /** Present when the item is a column of links (Services). */
  links?: NavLinkItem[];
};

/** Multi-column groups list their columns; single-column groups their links. */
function panelItems(group: NavGroup): PanelItem[] {
  if (group.columns.length > 1) {
    return group.columns.map((c) => ({
      key: c.heading,
      label: c.heading,
      description: c.description ?? group.overview.description ?? "",
      links: c.links,
    }));
  }
  return group.columns[0].links.map((l) => ({
    key: l.href,
    label: l.label,
    href: l.href,
    description: l.description ?? group.overview.description ?? "",
    ownDescription: l.description,
  }));
}

// Promo card copy: only claims the site already makes elsewhere.
const PROMO = {
  heading: "Custom web development that wins US customers.",
  body: "One in-house team designs, builds and supports your website, web app or online store.",
  points: [
    "One point of contact, kickoff to launch",
    "Clear milestones and no hidden costs",
    "A team that works in your time zone",
  ],
};

function DesktopPanel({
  group,
  open,
  panelId,
  pathname,
}: {
  group: NavGroup;
  open: boolean;
  panelId: string;
  pathname: string;
}) {
  const items = panelItems(group);
  // Groups whose items have no sub-pages use a simple icon grid; Services
  // (several categories) uses a category list beside the active category's pages.
  const flat = group.columns.length === 1;
  const overviewText = group.overview.label.toLowerCase().startsWith("all")
    ? `View ${group.overview.label.toLowerCase()}`
    : `View ${group.overview.label}`;
  const current = items.findIndex((it) =>
    it.href ? isPathActive(pathname, it.href) : it.links?.some((l) => isPathActive(pathname, l.href)),
  );
  const [active, setActive] = useState(current >= 0 ? current : 0);

  return (
    <div
      id={panelId}
      inert={!open}
      className={`absolute inset-x-0 top-full z-50 pt-[10px] transition-[opacity,transform] duration-150 ease-out motion-reduce:transition-none ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
      }`}
    >
      <div className={`relative mx-auto overflow-hidden rounded-[14px] ${flat ? (items.length > 6 ? "max-w-[1060px]" : "max-w-[780px]") : "max-w-[1120px]"} border border-ink/10 bg-surface-1 shadow-[0_30px_70px_-30px_rgba(31,26,22,0.4)]`}>
        {/* brand bar */}
        <div aria-hidden="true" className="h-[3px] bg-gradient-to-r from-primary via-[#D06A40] to-[#E9B48F]" />

        {/* header: which menu this is, what it covers, and the overview link */}
        <div className="flex items-center justify-between gap-6 border-b border-ink/10 px-[24px] py-[14px]">
          <div className="min-w-0">
            <p className="font-display text-[22px] leading-tight text-ink">{group.label}</p>
            {group.overview.description && (
              <p className="mt-[3px] text-[13.5px] text-ink-mute">{group.overview.description}</p>
            )}
          </div>
          <Link
            href={group.overview.href}
            className={`group/all inline-flex shrink-0 items-center gap-[6px] rounded-[8px] border border-ink/15 px-[14px] py-[8px] text-[13.5px] font-semibold text-ink transition-colors hover:border-primary hover:text-primary ${FOCUS_RING}`}
          >
            {overviewText}
            <ArrowRight className="h-[14px] w-[14px] transition-transform group-hover/all:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        {flat ? (
          <div className="p-[14px]">
            <ul className={`grid content-start gap-[4px] ${items.length > 6 ? "grid-cols-4" : "grid-cols-2"}`}>
              {items.map((it) => {
                const Icon = navIcon(it.href ?? it.key);
                const here = it.href ? isPathActive(pathname, it.href) : false;
                return (
                  <li key={it.key}>
                    <Link
                      href={it.href ?? group.overview.href}
                      aria-current={pathname === it.href ? "page" : undefined}
                      className={`group/item flex items-start gap-[12px] rounded-[10px] p-[10px] transition-colors ${FOCUS_RING} ${
                        here ? "bg-primary/10" : "hover:bg-ink/5"
                      }`}
                    >
                      <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[8px] border border-primary/15 bg-primary/10 text-primary transition-colors group-hover/item:bg-primary group-hover/item:text-white">
                        <Icon className="h-[16px] w-[16px]" aria-hidden="true" strokeWidth={1.8} />
                      </span>
                      <span className="min-w-0">
                        <span className={`block text-[14px] font-semibold leading-snug transition-colors group-hover/item:text-primary ${here ? "text-primary" : "text-ink"}`}>
                          {it.label}
                        </span>
                        {it.ownDescription && (
                          <span className="mt-[2px] block text-[12.5px] leading-snug text-ink-mute">{it.ownDescription}</span>
                        )}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
        <div className="grid grid-cols-[270px_minmax(0,1fr)_280px] gap-[14px] p-[14px]">
          {/* Left: category rail */}
          <div className="flex flex-col border-r border-ink/10 pr-[14px]">
            <p className="px-[10px] pb-[8px] pt-[4px] text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-mute">
              Categories
            </p>
            <ul className="flex flex-col gap-[2px]">
              {items.map((it, i) => {
                const isActive = i === active;
                const Icon = navIcon(it.key);
                return (
                  <li key={it.key}>
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={`${panelId}-preview-${i}`}
                      onPointerEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                      className={`relative flex w-full items-center gap-[12px] rounded-[10px] border px-[10px] py-[9px] text-left transition-colors ${FOCUS_RING} ${
                        isActive
                          ? "border-ink/10 bg-white shadow-[0_6px_18px_-10px_rgba(31,26,22,0.35)]"
                          : "border-transparent hover:bg-ink/[0.03]"
                      }`}
                    >
                      {isActive && (
                        <span aria-hidden="true" className="absolute inset-y-[10px] left-0 w-[3px] rounded-r-full bg-primary" />
                      )}
                      <span
                        className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[8px] transition-colors ${
                          isActive ? "bg-primary text-white" : "bg-ink/[0.05] text-ink-soft"
                        }`}
                      >
                        <Icon className="h-[15px] w-[15px]" aria-hidden="true" strokeWidth={1.8} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={`block text-[14px] leading-tight ${isActive ? "font-semibold text-ink" : "font-medium text-ink-soft"}`}>
                          {it.label}
                        </span>
                        <span className="mt-[2px] block truncate text-[12px] leading-tight text-ink-mute">{it.description}</span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className={`h-[14px] w-[14px] shrink-0 text-primary transition-[opacity,transform] ${
                          isActive ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
            <Link
              href="/costs"
              className={`mt-auto inline-flex items-center gap-[6px] rounded px-[10px] pt-[14px] text-[13px] font-medium text-ink-mute transition-colors hover:text-primary ${FOCUS_RING}`}
            >
              See pricing guides
              <ArrowRight className="h-[13px] w-[13px]" aria-hidden="true" />
            </Link>
          </div>

          {/* Middle: the active category's pages. Every category stays in the
              HTML (hidden) so all links remain crawlable without JS. */}
          <div className="min-w-0">
            {items.map((it, i) => (
              <ul
                key={it.key}
                id={`${panelId}-preview-${i}`}
                hidden={i !== active}
                className="grid grid-cols-2 content-start gap-[4px]"
              >
                {it.links?.map((l) => {
                  const Icon = navIcon(l.href);
                  const here = pathname === l.href;
                  return (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        aria-current={here ? "page" : undefined}
                        className={`group/item flex items-start gap-[12px] rounded-[10px] p-[10px] transition-colors ${FOCUS_RING} ${
                          here ? "bg-primary/10" : "hover:bg-ink/5"
                        }`}
                      >
                        <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[8px] border border-primary/15 bg-primary/10 text-primary transition-colors group-hover/item:bg-primary group-hover/item:text-white">
                          <Icon className="h-[16px] w-[16px]" aria-hidden="true" strokeWidth={1.8} />
                        </span>
                        <span className="min-w-0">
                          <span className={`block text-[14px] font-semibold leading-snug transition-colors group-hover/item:text-primary ${here ? "text-primary" : "text-ink"}`}>
                            {l.label}
                          </span>
                          {l.description && (
                            <span className="mt-[2px] block text-[12.5px] leading-snug text-ink-mute">{l.description}</span>
                          )}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>

          {/* Right: promo card */}
          <PromoCard />
        </div>
        )}

        {flat && (
          <div className="flex items-center justify-between gap-6 border-t border-ink/10 bg-surface-2/60 px-[24px] py-[12px]">
            <ul className="flex flex-wrap items-center gap-x-[18px] gap-y-[4px]">
              {(items.length > 6 ? PROMO.points : PROMO.points.slice(0, 2)).map((pt) => (
                <li key={pt} className="flex items-center gap-[6px] text-[12.5px] text-ink-soft">
                  <Check className="h-[13px] w-[13px] text-primary" aria-hidden="true" strokeWidth={2.5} />
                  {pt}
                </li>
              ))}
            </ul>
            <Link
              href={NAV_CTA.href}
              className={`group/cta inline-flex shrink-0 items-center gap-[6px] rounded-[8px] bg-primary px-[16px] py-[8px] text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-hover ${FOCUS_RING}`}
            >
              Discuss your project
              <ArrowUpRight className="h-[14px] w-[14px] transition-transform group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function PromoCard() {
  return (
    <div className="on-dark relative flex flex-col overflow-hidden rounded-[12px] bg-night p-[20px]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#B4471F]/30 blur-3xl" />
      <p className="relative inline-flex w-fit items-center gap-[6px] rounded-full border border-ink/15 bg-ink/5 px-[10px] py-[3px] text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
        ClickMasters
      </p>
      <p className="relative mt-[14px] font-display text-[19px] leading-snug text-ink">{PROMO.heading}</p>
      <p className="relative mt-[8px] text-[13.5px] leading-relaxed text-ink-soft">{PROMO.body}</p>
      <ul className="relative mb-[18px] mt-[14px] space-y-[8px]">
        {PROMO.points.map((pt) => (
          <li key={pt} className="flex items-start gap-[8px] text-[13.5px] leading-snug text-ink">
            <span className="mt-[1px] flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full bg-[#B4471F]">
              <Check className="h-[11px] w-[11px] text-white" aria-hidden="true" strokeWidth={3} />
            </span>
            {pt}
          </li>
        ))}
      </ul>
      <Link
        href={NAV_CTA.href}
        className="relative mt-auto inline-flex min-h-[38px] items-center justify-center gap-[6px] rounded-[8px] bg-white px-[18px] text-[14px] font-semibold text-[#B4471F] transition-colors hover:bg-[#F7F2EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-night"
      >
        Discuss your project
        <ArrowUpRight className="h-[15px] w-[15px]" aria-hidden="true" />
      </Link>
    </div>
  );
}

function MobileMenu({
  open,
  pathname,
  expanded,
  setExpanded,
  onNavigate,
}: {
  open: boolean;
  pathname: string;
  expanded: string | null;
  setExpanded: (id: string | null) => void;
  onNavigate: () => void;
}) {

  return (
    <div
      id="mobile-menu"
      inert={!open}
      className={`mt-2 max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-ink/10 bg-surface-1 shadow-[0_20px_60px_-30px_rgba(31,26,22,0.35)] lg:hidden ${
        open ? "block" : "hidden"
      }`}
    >
      <nav aria-label="Mobile" className="p-3">
        <a
          href={NAV_PHONE.href}
          className={`mb-2 flex min-h-[3rem] items-center justify-between rounded-xl bg-surface-1 px-4 text-sm font-semibold text-ink ${FOCUS_RING}`}
        >
          Call {NAV_PHONE.display}
          <Phone className="h-4 w-4" aria-hidden="true" />
        </a>

        <ul className="divide-y divide-ink/10">
          {NAV_GROUPS.map((group) => {
            const isOpen = expanded === group.id;
            const sectionId = `mobile-section-${group.id}`;
            return (
              <li key={group.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={sectionId}
                  onClick={() => setExpanded(isOpen ? null : group.id)}
                  className={`flex min-h-[3.25rem] w-full items-center justify-between rounded-xl px-4 text-left text-base font-semibold ${
                    isGroupActive(pathname, group) ? "text-primary" : "text-ink"
                  } ${FOCUS_RING}`}
                >
                  {group.label}
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div id={sectionId} hidden={!isOpen} className="pb-3">
                  {group.columns.map((column) => (
                    <div key={column.heading} className="mt-1">
                      {group.columns.length > 1 && (
                        <p className="px-4 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-primary">
                          {column.heading}
                        </p>
                      )}
                      <ul>
                        {column.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={onNavigate}
                              aria-current={pathname === link.href ? "page" : undefined}
                              className={`flex min-h-[2.75rem] items-center rounded-lg px-4 text-sm ${
                                pathname === link.href ? "bg-surface-1 text-ink" : "text-ink-soft"
                              } ${FOCUS_RING}`}
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  {group.overview.href !== group.columns[0]?.links[0]?.href && (
                    <Link
                      href={group.overview.href}
                      onClick={onNavigate}
                      className={`mt-1 flex min-h-[2.75rem] items-center gap-1 rounded-lg px-4 text-sm font-semibold text-primary ${FOCUS_RING}`}
                    >
                      {group.overview.label}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
          {/* ERP header navigation (renders nothing when the ERP has none) */}
          <CmsMobileLinks onNavigate={onNavigate} />
        </ul>

        <Link
          href={NAV_CTA.href}
          onClick={onNavigate}
          className={`mt-3 flex min-h-[3.25rem] items-center justify-center gap-2 rounded-md bg-primary text-base font-semibold text-white ${FOCUS_RING}`}
        >
          {NAV_CTA.label}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
