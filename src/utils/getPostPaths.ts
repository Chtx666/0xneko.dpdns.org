import { getRelativeLocaleUrl } from "astro:i18n";
import { BLOG_PATH } from "@/content.config";
import { slugifyStr } from "./slugify";
import { isLocale, type Locale } from "@/i18n/locales";

/** Path of a content file relative to its collection root, split in segments. */
function getRelativeSegments(filePath: string | undefined): string[] {
  return filePath?.replace(BLOG_PATH, "").split("/").filter(Boolean) ?? [];
}

/**
 * Language of a post = the first directory under `src/content/posts`.
 * Throws when a post sits outside a language directory, which would
 * otherwise silently produce a locale-less URL.
 */
export function getPostLocale(filePath: string | undefined): Locale {
  const first = getRelativeSegments(filePath)[0];
  if (!isLocale(first)) {
    throw new Error(
      `Post must live in a language directory (src/content/posts/<locale>/…): ${filePath}`
    );
  }
  return first;
}

function getIdSlug(id: string): string {
  const postId = id.split("/");
  return postId.length > 0 ? String(postId[postId.length - 1]) : id;
}

function getPostSlugPath(id: string, filePath: string | undefined): string {
  // Directory segments below the language folder, minus the file name itself.
  const subDirs = getRelativeSegments(filePath)
    .slice(1, -1)
    .filter(segment => !segment.startsWith("_"))
    .map(segment => slugifyStr(segment));

  const slug = getIdSlug(id);
  return subDirs.length > 0 ? [...subDirs, slug].join("/") : String(slug);
}

/**
 * Returns the slug-only path for use as a route param in `getStaticPaths`.
 * Language prefix excluded — Astro adds it from the `[locale]` segment.
 * e.g. `/examples/my-post`
 */
export function getPostSlug(id: string, filePath: string | undefined): string {
  return `/${getPostSlugPath(id, filePath)}`;
}

/**
 * Returns a fully navigable URL for use in `<a href>` and RSS links.
 * The locale always comes from the post's own directory.
 * e.g. `/zh-tw/posts/my-post` or `/en/posts/my-post`
 */
export function getPostUrl(id: string, filePath: string | undefined): string {
  return getRelativeLocaleUrl(
    getPostLocale(filePath),
    `posts/${getPostSlugPath(id, filePath)}`
  );
}
