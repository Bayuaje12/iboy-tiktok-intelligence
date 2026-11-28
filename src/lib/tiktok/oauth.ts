import { getEnv } from "@/lib/env";

export function getTikTokAuthUrl(state: string) {
  const env = getEnv();
  if (!env.TIKTOK_CLIENT_KEY || !env.TIKTOK_REDIRECT_URI) return null;
  const params = new URLSearchParams({
    client_key: env.TIKTOK_CLIENT_KEY,
    response_type: "code",
    scope: "user.info.basic,video.list",
    redirect_uri: env.TIKTOK_REDIRECT_URI,
    state,
  });
  return `https://www.tiktok.com/v2/auth/authorize/?${params.toString()}`;
}

export const TIKTOK_DATA_POLICY = {
  allowed: [
    "Authorized OAuth accounts only",
    "API-permitted public/profile/video fields",
    "Snapshot storage and historical comparison",
  ],
  forbidden: [
    "Scraping that violates TikTok terms",
    "DMs, passwords, private activity, private location",
    "Fabricated unavailable data",
    "Unsupported personal relationship conclusions",
  ],
} as const;
