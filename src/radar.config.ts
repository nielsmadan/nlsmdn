export const RADAR = {
  path: "/radar",
  title: "Radar",
  siteUrl: "https://nlsmdn.com/",
  segmentId: "30295bea-a99f-4b47-a275-751eb467de8e",
  allTopicId: "292b88de-7f8a-4256-a140-442b8590f702", // "Everything on the radar"
  blogTopicId: "45c57940-1901-411f-89e8-5494b15d6fd9", // "Blog posts"
  from: "Niels Madan <radar@nlsmdn.com>",
  notifyFrom: "2026-11-21", // YYYY-MM-DD go-live date; "" = notifications never send
  // Shown on the sign-up form and the confirm page; bump consentTextVersion when it changes.
  consentText:
    "I'll only email you about new and updated radar notes. You can unsubscribe any time.",
  consentTextVersion: "2026-12-12",
  turnstileSiteKey: "0x4AAAAAAGscK9S7BNi4MULh",
} as const;
