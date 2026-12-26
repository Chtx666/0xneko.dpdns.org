import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getLocaleFileUrl } from "@/utils/localeUrl";
import { LOCALES } from "@/i18n/locales";
import { useTranslations } from "@/i18n";
import config from "@/config";

/**
 * Legacy feed URL. The real feeds now live per language
 * (`/zh-tw/rss.xml`, `/en/rss.xml`); this document points readers there.
 */
export const GET: APIRoute = () =>
  rss({
    title: `${config.site.title} — feeds moved`,
    description: "This feed moved. Subscribe to a language-specific feed.",
    site: config.site.url,
    items: LOCALES.map(locale => {
      const t = useTranslations(locale);
      return {
        title: `${t.meta.title} (${locale})`,
        description: t.meta.description,
        link: getLocaleFileUrl(locale, "rss.xml"),
        pubDate: new Date(),
      };
    }),
  });
