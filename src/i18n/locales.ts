/**
 * Supported locales. Keep in sync with `i18n.locales` in `astro.config.ts`.
 *
 * The default locale is served without a URL prefix (`/posts`),
 * every other locale is prefixed (`/en/posts`).
 */
export const LOCALES = ["zh-TW", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "zh-TW";

/** Short label shown in the header language switcher. */
export const LOCALE_LABELS: Record<Locale, string> = {
  "zh-TW": "中文",
  en: "EN",
};

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

/** True for the locale whose content and site copy are written in English. */
export function isEnglishLocale(locale: string | undefined): boolean {
  return locale === "en";
}

/**
 * Value used for the `[...locale]` route param.
 * The default locale returns `undefined` so its URLs stay unprefixed.
 */
export function toLocaleParam(locale: Locale): string | undefined {
  return locale === DEFAULT_LOCALE ? undefined : locale;
}

/** Returns the other locale — used by the header language switcher. */
export function getCounterpartLocale(locale: string): Locale {
  return LOCALES.find(l => l !== locale) ?? DEFAULT_LOCALE;
}

/**
 * `getStaticPaths` for pages whose only dynamic segment is the locale.
 * Emits one route per locale; the default locale stays unprefixed.
 */
export function getLocaleStaticPaths() {
  return LOCALES.map(locale => ({ params: { locale: toLocaleParam(locale) } }));
}
