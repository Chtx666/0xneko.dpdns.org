import { getCollection } from "astro:content";
import type { PostEntry } from "@/types/post";
import { isEnglishLocale } from "@/i18n/locales";
import { getPostSlug } from "./getPostPaths";

/** Reads the post collection that belongs to the given locale. */
export async function getLocalizedPosts(locale: string): Promise<PostEntry[]> {
  return isEnglishLocale(locale)
    ? await getCollection("postsEn")
    : await getCollection("posts");
}

/**
 * Finds the counterpart of a post in the other language by slug.
 * Returns `undefined` when no translation exists yet.
 */
export async function findTranslation(
  entry: PostEntry,
  fromLocale: string
): Promise<PostEntry | undefined> {
  const slug = getPostSlug(entry.id, entry.filePath);
  const others = await getLocalizedPosts(
    isEnglishLocale(fromLocale) ? "zh-TW" : "en"
  );
  return others.find(other => getPostSlug(other.id, other.filePath) === slug);
}
