"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { CmsHeaderLinks, CmsMobileLinks } from "@/components/cms/CmsNavLinks";
import {
  NAV_CTA,
  NAV_GROUPS,
  NAV_PHONE,
  isGroupActive,
  type NavGroup,
} from "@/components/nav/navConfig";

// Disclosure navigation (not an ARIA "menu"): each top-level item is a
// <button aria-expanded> that shows a panel of ordinary links. Panels stay in
// the server HTML (hidden with `inert`), so every URL is crawlable without JS.

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const PANEL_WIDTH: Record<NavGroup["size"], string> = {
  mega: "w-full",
  // Fixed widths: these panels sit under a narrow <li>, so a % width would
  // shrink them to the button. Capped so they never exceed the viewport.
  wide: "w-[35rem] max-w-[calc(100vw-2rem)]",
  compact: "w-[22.5rem] max-w-[calc(100vw-2rem)]",
};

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
            ? "bg-background/90 py-1 shadow-[0_1px_0_rgba(31,26,22,0.08)] backdrop-blur-md"
            : "bg-transparent py-2 lg:py-3"
        }`}
      >
        <div className="layout-container px-4 sm:px-6 md:px-10">
          <nav
            ref={navRef}
            aria-label="Main"
            className="relative flex h-16 items-center justify-between gap-4 px-0"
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
                className="h-7 w-auto object-contain brightness-0"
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
                    className={group.size === "mega" ? "static" : "relative"}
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
                          className={`relative inline-flex min-h-[2.75rem] items-center whitespace-nowrap rounded-full pl-3 pr-1 text-sm font-semibold transition-colors xl:pl-4 ${FOCUS_RING} ${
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
                          className={`inline-flex min-h-[2.75rem] min-w-[2rem] items-center justify-center rounded-full pr-2 transition-colors ${FOCUS_RING} ${
                            open || active ? "text-ink" : "text-ink-soft hover:text-ink"
                          }`}
                        >
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
                          />
                        </button>
                        {active && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-primary"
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
                        className={`relative inline-flex min-h-[2.75rem] items-center gap-1 whitespace-nowrap rounded-full px-3 text-sm font-semibold transition-colors xl:px-4 ${FOCUS_RING} ${
                          open || active ? "text-ink" : "text-ink-soft hover:text-ink"
                        } ${open ? "bg-surface-1" : "hover:bg-ink/5"}`}
                      >
                        {group.label}
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
                        />
                        {active && (
                          <>
                            <span className="sr-only"> (current section)</span>
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-primary"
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

            <div className="hidden items-center gap-4 lg:flex">
              <a
                href={NAV_PHONE.href}
                className={`hidden items-center gap-2 rounded-full px-2 text-sm font-medium text-ink-soft hover:text-ink 2xl:inline-flex min-h-[2.75rem] ${FOCUS_RING}`}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {NAV_PHONE.display}
              </a>
              <Link
                href={NAV_CTA.href}
                className={`group inline-flex min-h-[2.75rem] items-center gap-2 whitespace-nowrap rounded-md bg-primary px-4 text-sm font-semibold text-white xl:px-5 transition-colors hover:bg-primary-hover ${FOCUS_RING}`}
              >
                {NAV_CTA.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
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

function NavItemLink({
  href,
  label,
  description,
  pathname,
  className = "",
}: {
  href: string;
  label: string;
  description?: string;
  pathname: string;
  className?: string;
}) {
  const current = pathname === href;
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`block rounded-lg px-3 py-2 text-sm transition-colors ${FOCUS_RING} ${
        current ? "bg-surface-1 text-ink" : "text-ink-soft hover:bg-ink/5 hover:text-ink"
      } ${className}`}
    >
      <span className="font-medium">{label}</span>
      {description && (
        <span className="mt-0.5 block text-xs font-normal text-ink-mute">{description}</span>
      )}
    </Link>
  );
}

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
  const mega = group.size === "mega";
  return (
    <div
      id={panelId}
      inert={!open}
      className={`absolute top-full z-50 pt-3 ${
        mega ? "inset-x-0" : "left-1/2 -translate-x-1/2"
      } ${PANEL_WIDTH[group.size]} transition-[opacity,transform] duration-150 ease-out motion-reduce:transition-none ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
      }`}
    >
      <div className="overflow-hidden rounded-2xl border border-ink/10 bg-surface-1 shadow-[0_30px_70px_-30px_rgba(31,26,22,0.35)]">
        <div
          className={
            mega
              ? "grid grid-cols-5 gap-2 p-5"
              : group.size === "wide"
                ? "p-4"
                : "p-3"
          }
        >
          {group.columns.map((column) => (
            <div key={column.heading}>
              <p className="px-3 pb-1 pt-1 text-xs font-semibold uppercase tracking-wider text-primary">
                {column.heading}
              </p>
              {column.description && (
                <p className="px-3 pb-2 text-xs text-ink-mute">{column.description}</p>
              )}
              <ul className={group.size === "wide" ? "grid grid-cols-2 gap-x-2" : ""}>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <NavItemLink {...link} pathname={pathname} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer row: section landing page and, for services, pricing */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 bg-surface-1 px-6 py-3">
          <p className="text-xs text-ink-soft">{group.overview.description}</p>
          <div className="flex items-center gap-4">
            {mega && (
              <Link
                href="/costs"
                className={`rounded text-sm font-medium text-ink-soft hover:text-ink ${FOCUS_RING}`}
              >
                Pricing guides
              </Link>
            )}
            {group.overview.href !== group.columns[0]?.links[0]?.href && (
              <Link
                href={group.overview.href}
                aria-current={pathname === group.overview.href ? "page" : undefined}
                className={`inline-flex items-center gap-1 rounded text-sm font-semibold text-primary hover:text-ink ${FOCUS_RING}`}
              >
                {group.overview.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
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
