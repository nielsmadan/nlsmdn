import rss from "@astrojs/rss";
import { SITE } from "@/config";
import { RADAR } from "@/radar.config";
import { feedItems } from "@/utils/radar/feed";
import { getRadarArticles } from "@/utils/radarCollections";

export async function GET() {
  const metas = await getRadarArticles();
  return rss({
    title: `${RADAR.title} | ${SITE.title}`,
    description: "New versions of the radar notes on nlsmdn.com.",
    site: new URL("radar/", SITE.website).href,
    items: feedItems(metas),
  });
}
