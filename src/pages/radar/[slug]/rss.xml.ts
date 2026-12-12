import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { SITE } from "@/config";
import type { RadarMeta } from "@/types/radar";
import { feedItems } from "@/utils/radar/feed";
import { getRadarArticles } from "@/utils/radarCollections";

export async function getStaticPaths() {
  const metas = await getRadarArticles();
  return metas.map((meta) => ({ params: { slug: meta.slug }, props: meta }));
}

export const GET: APIRoute = async ({ props }) => {
  const meta = props as RadarMeta;
  return rss({
    title: `${meta.title} | ${SITE.title}`,
    description: meta.description,
    site: new URL(`radar/${meta.slug}/`, SITE.website).href,
    items: feedItems([meta]),
  });
};
