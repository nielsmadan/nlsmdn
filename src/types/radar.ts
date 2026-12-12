export interface RadarMeta {
  slug: string;
  title: string;
  description: string;
  published: string;
  updated: string;
  lastVerified: string;
  cursor: string;
  minorEdits: string[];
  versions: RadarVersion[];
}

export interface RadarVersion {
  n: number;
  date: string;
  summary: string;
  pr: number | null;
}
