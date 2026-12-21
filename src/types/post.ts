import type { CollectionEntry } from "astro:content";

/** A post entry. All languages share the single `posts` collection. */
export type PostEntry = CollectionEntry<"posts">;
