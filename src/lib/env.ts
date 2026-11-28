import { z } from "zod";

const serverSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional().or(z.literal("")),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional().or(z.literal("")),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional().or(z.literal("")),
  GEMINI_API_KEY: z.string().optional().or(z.literal("")),
  TIKTOK_CLIENT_KEY: z.string().optional().or(z.literal("")),
  TIKTOK_CLIENT_SECRET: z.string().optional().or(z.literal("")),
  TIKTOK_REDIRECT_URI: z.string().optional().or(z.literal("")),
  APP_URL: z.string().optional().or(z.literal("")),
  CRON_SECRET: z.string().optional().or(z.literal("")),
  MOCK_MODE: z.string().optional().default("false"),
});

export type ServerEnv = z.infer<typeof serverSchema>;

let cached: ServerEnv | null = null;

export function getEnv(): ServerEnv {
  if (cached) return cached;
  const parsed = serverSchema.safeParse(process.env);
  if (!parsed.success) {
    console.error("Invalid environment variables", parsed.error.flatten().fieldErrors);
    cached = serverSchema.parse({});
    return cached;
  }
  cached = parsed.data;
  return cached;
}

export function isMockMode(): boolean {
  const env = getEnv();
  if (env.MOCK_MODE === "true") return true;
  // Auto-enable mock mode when core credentials are missing.
  return !env.NEXT_PUBLIC_SUPABASE_URL || !env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
}

export function hasSupabaseAdmin(): boolean {
  const env = getEnv();
  return Boolean(env.NEXT_PUBLIC_SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY);
}

export function hasGemini(): boolean {
  const env = getEnv();
  return Boolean(env.GEMINI_API_KEY);
}

export function hasTikTok(): boolean {
  const env = getEnv();
  return Boolean(env.TIKTOK_CLIENT_KEY && env.TIKTOK_CLIENT_SECRET && env.TIKTOK_REDIRECT_URI);
}
