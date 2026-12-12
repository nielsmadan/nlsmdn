import {
  RADAR_TOKEN_SECRET,
  RESEND_API_KEY,
  TURNSTILE_SECRET_KEY,
} from "astro:env/server";
import { RADAR } from "@/radar.config";
import { createResendClient } from "@/utils/radar/resend";
import type { SignupArticle, SignupConfig } from "@/utils/radar/signup";
import { getRadarArticles } from "@/utils/radarCollections";

export const signupConfig = (): SignupConfig => ({
  resendApiKey: RESEND_API_KEY,
  tokenSecret: RADAR_TOKEN_SECRET,
  turnstileSecret: TURNSTILE_SECRET_KEY,
  segmentId: RADAR.segmentId,
  allTopicId: RADAR.allTopicId,
  blogTopicId: RADAR.blogTopicId,
  from: RADAR.from,
  siteUrl: RADAR.siteUrl,
  consentTextVersion: RADAR.consentTextVersion,
});

export const signupArticles = async (): Promise<SignupArticle[]> =>
  (await getRadarArticles()).map(({ slug, title }) => ({ slug, title }));

export const signupResendClient = () =>
  createResendClient(RESEND_API_KEY ?? "");

export const nowSeconds = () => Math.floor(Date.now() / 1000);
