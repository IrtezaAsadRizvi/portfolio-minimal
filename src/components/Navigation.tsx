"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getContent, localePath, type Locale } from "@/lib/i18n";
import { GlassBadge, GlassLayer, type GlassOptics } from "@/components/liquid-glass";
import Icon from "./Icon";

// The bar is a still pane of frosted glass: no swell, no drop shadow, a faint line on its rim.
const BAR_GLASS: GlassOptics = {
  shadow: 0,
  cursorLight: false,
  dispersion: 0,
  light: 0.5,
  borderColor: "#ffffff",
  borderAlpha: 0.1,
};

// The link that carries the moving "Now" badge (the current focus).
const BADGE_HREF = "/ai";

function NowBadge() {
  return <GlassBadge className="w-12! bg-accent! text-background! font-sans">Now</GlassBadge>;
}

export default function Navigation({ locale }: { locale: Locale }) {
  const { logo, menuLabel, availableForWork, links } = getContent(locale).common.navigation;
  const pathname = usePathname();
  const normalized =
    pathname.endsWith("/") && pathname !== "/"
      ? pathname.slice(0, -1)
      : pathname;

  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : prev;
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        data-glass-host=""
        className="fixed top-0 -inset-x-3 px-3 z-30 h-[var(--nav)] border-b border-outline-variant/40 bg-background/75 backdrop-blur-xl"
      >
        <GlassLayer material="clear" blur={12} tint={0.7} swell={false} optics={BAR_GLASS} />
        <nav className="wrap h-full flex items-center justify-between">
          <Link
            href={localePath(locale, "/")}
            className="flex items-center gap-3 h-11 text-primary"
          >
            <Image
              src="/logo.png"
              alt=""
              width={28}
              height={28}
              priority
              className="rounded-[6px]"
            />
            <span className="font-display text-xl leading-none">{logo}</span>
          </Link>

          <div className="hidden lg:flex gap-8 items-center">
            {links.map((link) => {
              const localizedHref = localePath(locale, link.href);
              const isActive = normalized === localizedHref;
              return (
                <Link
                  key={link.href}
                  href={localizedHref}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative inline-flex items-center gap-2 text-[15px] font-medium nav-link ${
                    isActive ? "text-primary" : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  {link.label}
                  {link.href === BADGE_HREF && <NowBadge />}
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={menuLabel}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="lg:hidden -me-2.5 flex items-center justify-center w-11 h-11 text-primary"
          >
            <Icon name="menu" size={22} />
          </button>
        </nav>
      </header>

      {/* Under 1024px the menu is a full-screen sheet. */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={menuLabel}
        inert={!open}
        className={`lg:hidden fixed inset-0 z-40 flex flex-col bg-background transition-[opacity,transform] ease-(--ease) ${
          open
            ? "opacity-100 translate-y-0 duration-200"
            : "opacity-0 -translate-y-1.5 pointer-events-none duration-[120ms]"
        }`}
      >
        <div className="wrap h-[var(--nav)] shrink-0 flex items-center justify-between">
          <span className="label">{menuLabel}</span>
          <button
            type="button"
            onClick={close}
            aria-label="Close menu"
            className="-me-2.5 flex items-center justify-center w-11 h-11 text-primary"
          >
            <Icon name="close" size={22} />
          </button>
        </div>

        <ul className="wrap rows flex-1 overflow-y-auto pt-4">
          {links.map((link) => {
            const localizedHref = localePath(locale, link.href);
            const isActive = normalized === localizedHref;
            return (
              <li key={link.href}>
                <Link
                  href={localizedHref}
                  onClick={close}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative flex items-center gap-3 h-14 font-display text-2xl ${
                    isActive ? "text-accent" : "text-primary"
                  }`}
                >
                  {link.label}
                  {link.href === BADGE_HREF && <NowBadge />}
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="wrap label flex items-center gap-2 py-8">
          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent" />
          {availableForWork}
        </p>
      </div>
    </>
  );
}
