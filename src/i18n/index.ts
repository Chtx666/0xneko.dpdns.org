import type { UIStrings } from "./types";
import { LOCALES } from "./locales";

export { tplStr } from "./format";

const modules = import.meta.glob<{ default: UIStrings }>("./lang/*.ts", {
  eager: true,
});

const translations: Record<string, UIStrings> = {};
for (const [path, mod] of Object.entries(modules)) {
  const locale = path.slice("./lang/".length, -".ts".length);
  translations[locale] = mod.default;
}

/**
 * UI strings for the given locale.
 * Falls back to the first registered language when the locale is unknown
 * (e.g. the language entry page at `/`).
 */
export function useTranslations(locale?: string): UIStrings {
  return translations[locale ?? ""] ?? translations[LOCALES[0]];
}
