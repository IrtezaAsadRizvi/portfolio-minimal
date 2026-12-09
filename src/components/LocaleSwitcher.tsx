"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LOCALES, DEFAULT_LOCALE, type Locale } from "@/lib/i18n";
import Icon from "./Icon";

const LABELS: Record<Locale, string> = {
  en: "EN",
  de: "DE",
  es: "ES",
  fr: "FR",
  zh: "ZH",
  bn: "BN",
  ar: "AR",
  fi: "FI",
  da: "DA",
};

const FULL_NAMES: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  es: "Español",
  fr: "Français",
  zh: "中文",
  bn: "বাংলা",
  ar: "العربية",
  fi: "Suomi",
  da: "Dansk",
};

function stripLocalePrefix(pathname: string): { locale: Locale; rest: string } {
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];
  if (first && (LOCALES as readonly string[]).includes(first)) {
    const rest = "/" + segments.slice(1).join("/");
    return { locale: first as Locale, rest: rest === "/" ? "/" : rest };
  }
  return { locale: DEFAULT_LOCALE, rest: pathname || "/" };
}

function buildLocalizedPath(locale: Locale, rest: string): string {
  const cleanRest = rest.startsWith("/") ? rest : `/${rest}`;
  if (locale === DEFAULT_LOCALE) return cleanRest;
  return cleanRest === "/" ? `/${locale}` : `/${locale}${cleanRest}`;
}

export default function LocaleSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleSelect = (next: Locale) => {
    setOpen(false);
    if (next === locale) return;
    try {
      window.localStorage.setItem("locale", next);
    } catch {
      /* ignore */
    }
    const { rest } = stripLocalePrefix(pathname);
    const englishOnly = /^\/(projects|writing)\/[^/]+/.test(rest);
    let target = rest;
    if (englishOnly && next !== DEFAULT_LOCALE) {
      target = rest.startsWith("/projects") ? "/projects" : "/writing";
    }
    router.push(buildLocalizedPath(next, target));
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={FULL_NAMES[locale]}
        className="label flex items-center gap-1.5 h-11 hover:text-primary transition-colors duration-150"
      >
        <Icon name="globe" size={16} />
        {LABELS[locale]}
        <Icon
          name="chevronDown"
          size={16}
          className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute end-0 bottom-full mb-2 min-w-44 rounded-(--r-md) border border-outline-variant/60 bg-surface-container/85 backdrop-blur-xl p-1 shadow-lg shadow-black/20"
        >
          {LOCALES.map((l) => (
            <li key={l}>
              <button
                type="button"
                role="option"
                aria-selected={l === locale}
                onClick={() => handleSelect(l)}
                className={`w-full text-start text-sm h-10 px-3 rounded-(--r-sm) transition-colors duration-150 flex items-center justify-between gap-4 ${
                  l === locale
                    ? "text-accent bg-surface-container-high/70"
                    : "text-on-surface hover:text-primary hover:bg-surface-container-high/70"
                }`}
              >
                <span>{FULL_NAMES[l]}</span>
                <span className="label">{LABELS[l]}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
