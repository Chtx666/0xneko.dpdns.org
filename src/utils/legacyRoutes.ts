import { getRelativeLocaleUrl } from "astro:i18n";
import { getCollection } from "astro:content";
import { getPostLocale, getPostSlug, getPostUrl } from "./getPostPaths";
import { getSortedPosts } from "./getSortedPosts";
import { postFilter } from "./postFilter";
import { getUniqueTags } from "./getUniqueTags";
import { slugifyAll } from "./slugify";
import { LOCALES } from "@/i18n/locales";
import config from "@/config";

export type LegacyRoute = {
  /** Path below `/posts` or `/tags` that used to exist without a prefix. */
  path: string;
  /** Language code → new URL, ordered like `LOCALES`. */
  targets: Record<string, string>;
};

/** Keys in `LOCALES` order so the fallback target never depends on collection order. */
const orderTargets = (targets: Record<string, string>) =>
  Object.fromEntries(
    LOCALES.filter(locale => targets[locale]).map(locale => [
      locale,
      targets[locale],
    ])
  );

/** Pre-i18n URLs for posts and their pagination. */
export async function getLegacyPostRoutes(): Promise<LegacyRoute[]> {
  const posts = (await getCollection("posts")).filter(postFilter);
  const routes = new Map<string, Record<string, string>>();

  for (const post of posts) {
    const slug = getPostSlug(post.id, post.filePath).replace(/^\//, "");
    const locale = getPostLocale(post.filePath);
    const targets = routes.get(slug) ?? {};
    targets[locale] = getPostUrl(post.id, post.filePath);
    routes.set(slug, targets);
  }

  // Pagination: /posts/2, /posts/3, …
  for (const locale of LOCALES) {
    const count = getSortedPosts(
      posts.filter(post => getPostLocale(post.filePath) === locale)
    ).length;
    const lastPage = Math.ceil(count / config.posts.perPage);

    for (let page = 2; page <= lastPage; page++) {
      const targets = routes.get(String(page)) ?? {};
      targets[locale] = getRelativeLocaleUrl(locale, `posts/${page}`);
      routes.set(String(page), targets);
    }
  }

  return [...routes].map(([path, targets]) => ({
    path,
    targets: orderTargets(targets),
  }));
}

/** Pre-i18n URLs for tag pages and their pagination. */
export async function getLegacyTagRoutes(): Promise<LegacyRoute[]> {
  const posts = (await getCollection("posts")).filter(postFilter);
  const routes = new Map<string, Record<string, string>>();

  for (const locale of LOCALES) {
    const localePosts = posts.filter(
      post => getPostLocale(post.filePath) === locale
    );

    for (const { tag } of getUniqueTags(localePosts)) {
      const targets = routes.get(tag) ?? {};
      targets[locale] = getRelativeLocaleUrl(locale, `tags/${tag}`);
      routes.set(tag, targets);

      const tagPosts = getSortedPosts(
        localePosts.filter(({ data }) => slugifyAll(data.tags).includes(tag))
      );
      const lastPage = Math.ceil(tagPosts.length / config.posts.perPage);

      for (let page = 2; page <= lastPage; page++) {
        const path = `${tag}/${page}`;
        const pageTargets = routes.get(path) ?? {};
        pageTargets[locale] = getRelativeLocaleUrl(locale, `tags/${path}`);
        routes.set(path, pageTargets);
      }
    }
  }

  return [...routes].map(([path, targets]) => ({
    path,
    targets: orderTargets(targets),
  }));
}
