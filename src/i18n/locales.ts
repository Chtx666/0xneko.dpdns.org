/**
 * Single source of truth for the languages this site publishes in.
 *
 * Every language is served under its own prefix (`/zh-tw/...`, `/en/...`).
 * The first entry is the default language: `/` renders it and unknown
 * locales fall back to it. The order also decides the switcher order.
 *
 * Locale keys are lowercase on purpose: Astro lowercases locale prefixes in
 * URLs, and GitHub Pages is case-sensitive, so the route param and the
 * directory name must match the URL exactly. `LOCALE_HTML_LANG` restores the
 * canonical BCP 47 casing for `lang` / `hreflang` attributes.
 *
 * This file is imported by `astro.config.ts`, so it must stay dependency-free.
 */
export const LOCALES = ["zh-tw", "en"] as const;

export type Locale = (typeof LOCALES)[number];

/** Canonical BCP 47 tag for HTML `lang` / `hreflang`. */
export const LOCALE_HTML_LANG: Record<Locale, string> = {
  "zh-tw": "zh-TW",
  en: "en",
};

/** Short label shown in the header language switcher. */
export const LOCALE_LABELS: Record<Locale, string> = {
  "zh-tw": "繁中",
  en: "EN",
};

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

/** Coerces an arbitrary string to a known locale, falling back to the default. */
export function resolveLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : LOCALES[0];
}

/** `lang` / `hreflang` value for a locale key. */
export function htmlLang(locale: Locale): string {
  return LOCALE_HTML_LANG[locale] ?? locale;
}

/** `getStaticPaths` for pages whose only dynamic segment is the locale. */
export function getLocaleStaticPaths() {
  return LOCALES.map(locale => ({ params: { locale } }));
}
