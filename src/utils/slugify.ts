import { slug as slugger } from "github-slugger";
import type { CollectionEntry } from "astro:content";

// strip accents so Spanish titles give ASCII urls: "qué" -> "que"
const deaccent = (str: string) =>
  str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export const slugifyStr = (str: string) => slugger(deaccent(str));

const slugify = (post: CollectionEntry<"blog">["data"]) =>
  post.postSlug ? slugifyStr(post.postSlug) : slugifyStr(post.title);

export const slugifyAll = (arr: string[]) => arr.map(str => slugifyStr(str));

export default slugify;
