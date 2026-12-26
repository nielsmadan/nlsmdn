const SAFE_SCHEMES = new Set(["http", "https", "mailto"]);

export const isSafeUrl = (url: string) => {
  const scheme = url
    .replace(/[\t\n\r]/g, "")
    .replace(/^[\s\x00-\x1f]+/, "")
    .match(/^([a-z][a-z0-9+.-]*):/i)?.[1];
  return !scheme || SAFE_SCHEMES.has(scheme.toLowerCase());
};
