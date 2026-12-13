import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getSortedPosts } from "@/utils/getSortedPosts";
import { getPostUrl } from "@/utils/getPostPaths";
import { getLocalizedPosts } from "@/utils/postsByLocale";
import { useTranslations } from "@/i18n";
import { LOCALES, toLocaleParam } from "@/i18n/locales";
import config from "@/config";

export function getStaticPaths() {
  return LOCALES.map(locale => ({
    params: { locale: toLocaleParam(locale) },
    props: { locale },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const locale = (props as { locale: string }).locale;
  const t = useTranslations(locale);
  const sortedPosts = getSortedPosts(await getLocalizedPosts(locale));

  return rss({
    title: t.meta.title,
    description: t.meta.description,
    site: config.site.url,
    items: sortedPosts.map(({ data, id, filePath }) => ({
      link: getPostUrl(id, filePath, locale),
      title: data.title,
      description: data.description,
      pubDate: new Date(data.modDatetime ?? data.pubDatetime),
    })),
  });
};
