import { RADAR } from "@/radar.config";
import type { RadarMeta } from "@/types/radar";

export interface RadarArticle<T> {
  meta: RadarMeta;
  versions: T[];
  current: T | null;
}

export const includeRadarSamples = (envValue: string | undefined) =>
  envValue === "1";

export const radarGlob = (pattern: string, includeSamples: boolean) =>
  includeSamples ? [pattern] : [pattern, "!_*/**"];

export const radarTextId = (entry: string) => entry.replace(/\.md$/, "");

export const radarMetaId = (entry: string) => entry.split("/")[0];

export const sortArticles = (metas: RadarMeta[]) =>
  [...metas].sort(
    (a, b) =>
      b.updated.localeCompare(a.updated) || a.title.localeCompare(b.title),
  );

export const selectArticle = <T extends { id: string }>(
  meta: RadarMeta,
  texts: T[],
): RadarArticle<T> => {
  const byId = new Map(texts.map((t) => [t.id, t]));
  const versions = meta.versions.map(({ n }) => {
    const text = byId.get(`${meta.slug}/v${n}`);
    if (!text) throw new Error(`Radar ${meta.slug}: v${n}.md is missing`);
    return text;
  });
  return {
    meta,
    versions,
    current: byId.get(`${meta.slug}/current`) ?? null,
  };
};

export const getPublicText = <T>(article: RadarArticle<T>): T => {
  const latest = article.current ?? article.versions.at(-1);
  if (!latest) throw new Error(`Radar ${article.meta.slug} has no text`);
  return latest;
};

export const articlePath = (slug: string) => `${RADAR.path}/${slug}/`;

export const changesPath = (slug: string, version?: number | "current") =>
  version === undefined
    ? `${articlePath(slug)}changes/`
    : `${articlePath(slug)}changes/${version === "current" ? "current" : `v${version}`}/`;

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const formatRadarDate = (isoDate: string) => {
  const [year, month, day] = isoDate.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]}, ${year}`;
};

export interface VersionLinePart {
  text: string;
  href?: string;
}

export const versionLine = (
  meta: RadarMeta,
  opts: { hasCurrent: boolean; showFirstPublished?: boolean },
): VersionLinePart[] => {
  const n = meta.versions.at(-1)?.n ?? 1;
  return [
    { text: `Version ${n}` },
    { text: `Updated ${formatRadarDate(meta.updated)}` },
    { text: "What changed", href: changesPath(meta.slug) },
    ...(meta.lastVerified > meta.updated
      ? [{ text: `Last verified ${formatRadarDate(meta.lastVerified)}` }]
      : []),
    ...(opts.hasCurrent
      ? [
          {
            text: `minor edits since version ${n}`,
            href: changesPath(meta.slug, "current"),
          },
        ]
      : []),
    ...(opts.showFirstPublished && n > 1
      ? [{ text: `First published ${formatRadarDate(meta.published)}` }]
      : []),
  ];
};
