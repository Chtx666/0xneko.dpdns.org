import { getRelativeLocaleUrl } from "astro:i18n";
import { BLOG_PATH, BLOG_PATH_EN } from "@/content.config";
import { slugifyStr } from "./slugify";
import config from "@/config";

/**
 * Picks the content root a post's file lives in.
 * `posts-en` is checked first because `posts` is a prefix of it.
 */
function resolveContentBase(filePath: string | undefined): string {
  return filePath?.includes(BLOG_PATH_EN) ? BLOG_PATH_EN : BLOG_PATH;
}

function getPostPathSegments(
  filePath: string | undefined,
  base: string = BLOG_PATH
): string[] {
  return (
    filePath
      ?.replace(base, "")
      .split("/")
      .filter(path => path !== "")
      .filter(path => !path.startsWith("_"))
      .slice(0, -1)
      .map(segment => slugifyStr(segment)) ?? []
  );
}

function getIdSlug(id: string): string {
  const postId = id.split("/");
  return postId.length > 0 ? String(postId[postId.length - 1]) : id;
}

function getPostSlugPath(id: string, filePath: string | undefined): string {
  const base = resolveContentBase(filePath);
  const pathSegments = getPostPathSegments(filePath, base);
  const slug = getIdSlug(id);
  return pathSegments.length > 0
    ? [...pathSegments, slug].join("/")
    : String(slug);
}

/**
 * Returns the slug-only path for use as a route param in `getStaticPaths`.
 * No base prefix, no locale — Astro handles those at a higher level.
 * e.g. `/examples/my-post`
 */
export function getPostSlug(id: string, filePath: string | undefined): string {
  return `/${getPostSlugPath(id, filePath)}`;
}

/**
 * Returns a fully navigable URL for use in `<a href>` and RSS links.
 * Applies both locale routing and the configured Astro base via
 * `getRelativeLocaleUrl`.
 * e.g. `/posts/my-post` or `/en/posts/my-post`
 *
 * The locale is derived from the collection the file belongs to, so English
 * posts always resolve under `/en/` regardless of the caller.
 */
export function getPostUrl(
  id: string,
  filePath: string | undefined,
  locale: string | undefined = config.site.lang
): string {
  const isEnglish = resolveContentBase(filePath) === BLOG_PATH_EN;
  return getRelativeLocaleUrl(
    isEnglish ? "en" : locale,
    `posts/${getPostSlugPath(id, filePath)}`
  );
}
