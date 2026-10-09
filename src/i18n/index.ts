import { useParams } from "@tanstack/react-router";

import { de } from "./de";
import { en } from "./en";
import { hu, type Dict, type PageMeta } from "./hu";

export const LOCALES = ["hu", "en", "de"] as const;
export type Locale = (typeof LOCALES)[number];
export const FOREIGN_LOCALES = ["en", "de"] as const;

const DICTS: Record<Locale, Dict> = { hu, en, de };

export function isForeignLocale(value: unknown): value is "en" | "de" {
  return value === "en" || value === "de";
}

export function toLocale(value: unknown): Locale {
  return isForeignLocale(value) ? value : "hu";
}

export function getDict(locale: Locale): Dict {
  return DICTS[locale];
}

export function useLocale(): Locale {
  const params = useParams({ strict: false }) as { lang?: string };
  return toLocale(params.lang);
}

export function useT(): Dict {
  return getDict(useLocale());
}

/** Prefix a Hungarian base path ("/kapcsolat") with the locale ("/en/kapcsolat"). */
export function localePath(locale: Locale, path: string): string {
  if (locale === "hu") return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Strip a leading /en or /de from a pathname. */
export function basePath(pathname: string): string {
  const m = pathname.match(/^\/(en|de)(\/.*)?$/);
  if (!m) return pathname || "/";
  return m[2] || "/";
}

const SITE_URL = "https://www.drkrizsan.com";

export function pageHead(
  locale: Locale,
  key: keyof Dict["meta"],
  path: string,
  extra: { ogType?: string } = {},
) {
  const m: PageMeta = getDict(locale).meta[key];
  return {
    meta: [
      { title: m.title },
      { name: "description", content: m.description },
      { property: "og:title", content: m.ogTitle },
      { property: "og:description", content: m.ogDescription },
      { property: "og:type", content: extra.ogType ?? "website" },
      { property: "og:locale", content: getDict(locale).dateLocale.replace("-", "_") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      ...LOCALES.map((l) => ({
        rel: "alternate",
        hrefLang: l,
        href: `${SITE_URL}${localePath(l, path)}`,
      })),
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}${path}` },
    ],
  };
}
