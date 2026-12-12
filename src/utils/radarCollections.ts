import { type CollectionEntry, getCollection, getEntry } from "astro:content";
import {
  type RadarArticle,
  selectArticle,
  sortArticles,
} from "@/utils/radar/articles";

export type RadarText = CollectionEntry<"radarTexts">;

export const getRadarArticles = async () => {
  const entries = await getCollection("radarMeta");
  return sortArticles(entries.map((e) => e.data));
};

export const getArticle = async (
  slug: string,
): Promise<RadarArticle<RadarText> | null> => {
  const entry = await getEntry("radarMeta", slug);
  if (!entry) return null;
  const texts = await getCollection("radarTexts", ({ id }) =>
    id.startsWith(`${slug}/`),
  );
  return selectArticle(entry.data, texts);
};
