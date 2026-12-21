import { getRelativeLocaleUrl } from "astro:i18n";

/**
 * Locale URL for a file endpoint (e.g. `rss.xml`).
 * `getRelativeLocaleUrl` always appends a trailing slash; static hosts serve
 * `/en/rss.xml/` as a 404 because the file is not a directory.
 */
export function getLocaleFileUrl(locale: string, path: string): string {
  return getRelativeLocaleUrl(locale, path).replace(/\/+$/, "");
}
