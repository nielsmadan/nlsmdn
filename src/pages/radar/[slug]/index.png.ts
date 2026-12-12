import type { APIRoute } from "astro";
import { SITE } from "@/config";
import type { RadarMeta } from "@/types/radar";
import { generateOgImageForRadar } from "@/utils/generateOgImages";
import { getRadarArticles } from "@/utils/radarCollections";

export async function getStaticPaths() {
  if (!SITE.dynamicOgImage) {
    return [];
  }

  const metas = await getRadarArticles();
  return metas.map((meta) => ({ params: { slug: meta.slug }, props: meta }));
}

export const GET: APIRoute = async ({ props }) => {
  if (!SITE.dynamicOgImage) {
    return new Response(null, {
      status: 404,
      statusText: "Not found",
    });
  }

  const buffer = await generateOgImageForRadar(props as RadarMeta);
  return new Response(new Uint8Array(buffer), {
    headers: { "Content-Type": "image/png" },
  });
};
