import { NextResponse } from "next/server";
import { getEnv, hasTikTok } from "@/lib/env";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const error = searchParams.get("error");

  if (error) {
    return NextResponse.json({ ok: false, error, description: searchParams.get("error_description") }, { status: 400 });
  }

  if (!hasTikTok()) {
    return NextResponse.json({
      ok: false,
      error: "TikTok credentials not configured",
      required: ["TIKTOK_CLIENT_KEY", "TIKTOK_CLIENT_SECRET", "TIKTOK_REDIRECT_URI"],
      received: { code: Boolean(code), state: Boolean(state) },
    }, { status: 503 });
  }

  // TODO: Validate state from secure server-side store, exchange code for token, store encrypted token in Supabase.
  // Never expose client secret to frontend.
  const env = getEnv();
  return NextResponse.json({
    ok: true,
    message: "OAuth callback received. Token exchange must be implemented with secure state validation and encrypted token storage.",
    hasCode: Boolean(code),
    hasState: Boolean(state),
    redirectUri: env.TIKTOK_REDIRECT_URI,
  });
}
