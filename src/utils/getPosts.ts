import { getCollection, type CollectionEntry } from "astro:content";
import type { Lang } from "@i18n";

export const postLang = (post: CollectionEntry<"blog">): Lang =>
  post.id.split("/")[0] as Lang;

/** Same file name in the other language folder */
export const translationKey = (post: CollectionEntry<"blog">) =>
  post.id.split("/").slice(1).join("/");

/** Published (non-draft) posts of one language */
export const getPosts = (lang: Lang) =>
  getCollection("blog", post => !post.data.draft && postLang(post) === lang);
