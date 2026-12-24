import type { APIRoute } from "astro";
import { type CollectionEntry } from "astro:content";
import { generateOgImageForPost } from "@utils/generateOgImages";
import { slugifyStr } from "@utils/slugify";
import { LANGS, DEFAULT_LANG } from "@i18n";
import { getPosts } from "@utils/getPosts";

export async function getStaticPaths() {
  const paths = [];
  for (const lang of LANGS) {
    const posts = await getPosts(lang);
    for (const post of posts.filter(({ data }) => !data.ogImage)) {
      paths.push({
        params: {
          lang: lang === DEFAULT_LANG ? undefined : lang,
          slug: slugifyStr(post.data.title),
        },
        props: post,
      });
    }
  }
  return paths;
}

export const GET: APIRoute = async ({ props }) =>
  new Response(await generateOgImageForPost(props as CollectionEntry<"blog">), {
    headers: { "Content-Type": "image/png" },
  });
