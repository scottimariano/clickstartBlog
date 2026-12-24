import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import getSortedPosts from "@utils/getSortedPosts";
import slugify from "@utils/slugify";
import { SITE } from "@config";
import { langPaths, localePath, ui, type Lang } from "@i18n";
import { getPosts } from "@utils/getPosts";

export const getStaticPaths = langPaths;

export async function GET({ props }: APIContext) {
  const lang = props.lang as Lang;
  const posts = await getPosts(lang);
  const sortedPosts = getSortedPosts(posts);
  return rss({
    title: SITE.title,
    description: ui[lang].siteDesc,
    site: SITE.website,
    items: sortedPosts.map(({ data }) => ({
      link: localePath(lang, `/posts/${slugify(data)}`).slice(1),
      title: data.title,
      description: data.description,
      pubDate: new Date(data.pubDatetime),
    })),
  });
}
