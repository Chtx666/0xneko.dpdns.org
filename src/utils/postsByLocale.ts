import { getCollection } from "astro:content";
import type { PostEntry } from "@/types/post";
import { getPostLocale, getPostSlug } from "./getPostPaths";

/** All posts of one language. */
export async function getPostsForLocale(locale: string): Promise<PostEntry[]> {
  const posts = await getCollection("posts");
  return posts.filter(post => getPostLocale(post.filePath) === locale);
}

/**
 * Same post in every language that has it, keyed by locale.
 * Used by the language switcher on post pages.
 */
export async function getPostAlternates(
  entry: PostEntry
): Promise<Record<string, PostEntry>> {
  const slug = getPostSlug(entry.id, entry.filePath);
  const posts = await getCollection("posts");

  return Object.fromEntries(
    posts
      .filter(post => getPostSlug(post.id, post.filePath) === slug)
      .map(post => [getPostLocale(post.filePath), post])
  );
}
