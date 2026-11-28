import { NextResponse } from "next/server";
import { getEnv, hasGemini, hasSupabaseAdmin, hasTikTok, isMockMode } from "@/lib/env";

export async function GET() {
  const env = getEnv();
  return NextResponse.json({
    ok: true,
    name: "IBOY TIKTOK INTELLIGENCE",
    mode: isMockMode() ? "mock" : "configured",
    checks: {
      supabaseUrl: Boolean(env.NEXT_PUBLIC_SUPABASE_URL),
      supabaseAnonKey: Boolean(env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
      supabaseServiceRole: hasSupabaseAdmin(),
      gemini: hasGemini(),
      tiktok: hasTikTok(),
      cronSecret: Boolean(env.CRON_SECRET),
    },
    timestamp: new Date().toISOString(),
  });
}
