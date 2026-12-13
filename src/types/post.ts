import type { CollectionEntry } from "astro:content";

/** A post from any language collection. Both use the same frontmatter schema. */
export type PostEntry = CollectionEntry<"posts"> | CollectionEntry<"postsEn">;
