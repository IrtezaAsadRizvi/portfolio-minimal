import type { Metadata } from "next";
import { LOCALES, DEFAULT_LOCALE, type Locale } from "@/lib/i18n";

const HTML_LANG: Record<Locale, string> = {
  en: "en",
  de: "de",
  es: "es",
  fr: "fr",
  zh: "zh",
  bn: "bn",
  ar: "ar",
  fi: "fi",
  da: "da",
};

// Open Graph wants language_TERRITORY codes.
const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  de: "de_DE",
  es: "es_ES",
  fr: "fr_FR",
  zh: "zh_CN",
  bn: "bn_BD",
  ar: "ar_AR",
  fi: "fi_FI",
  da: "da_DK",
};

function pathFor(locale: Locale, path: string): string {
  const cleanPath = path === "/" ? "" : path;
  if (locale === DEFAULT_LOCALE) return cleanPath || "/";
  return `/${locale}${cleanPath}`;
}

interface PageMeta {
  title: string;
  description: string;
}

export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Irteza Asad Rizvi - Senior Full-Stack & AI Automation Engineer",
};

interface MetaOptions {
  type?: "website" | "profile";
  /** Page exists in English only (case studies, articles): no locale hreflang. */
  englishOnly?: boolean;
}

export function buildMetadata(
  locale: Locale,
  path: string,
  meta: PageMeta,
  { type = "website", englishOnly = false }: MetaOptions = {},
): Metadata {
  const canonical = pathFor(locale, path);
  const languages: Record<string, string> = {};
  for (const l of englishOnly ? [DEFAULT_LOCALE] : LOCALES) {
    languages[HTML_LANG[l]] = pathFor(l, path);
  }
  languages["x-default"] = pathFor(DEFAULT_LOCALE, path);
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical, languages },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonical,
      type,
      locale: OG_LOCALE[locale],
      siteName: "Irteza Asad Rizvi",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [OG_IMAGE.url],
    },
  };
}
