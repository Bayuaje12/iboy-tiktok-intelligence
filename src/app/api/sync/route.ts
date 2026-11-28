import { NextResponse } from "next/server";
import { getEnv } from "@/lib/env";

export async function POST(req: Request) {
  const env = getEnv();
  const auth = req.headers.get("authorization");
  const expected = env.CRON_SECRET ? `Bearer ${env.CRON_SECRET}` : null;

  if (!expected) {
    return NextResponse.json({ error: "CRON_SECRET not configured" }, { status: 503 });
  }
  if (auth !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Real sync workflow should: find active connections, check tokens, fetch permitted data,
  // save snapshots, compare, record changes, generate Gemini report, create notifications.
  // Here we return a safe stub that documents the workflow.
  return NextResponse.json({
    ok: true,
    message: "Sync job accepted. Implement worker with Supabase cron/edge function for production execution.",
    workflow: [
      "find_active_authorized_connections",
      "check_token_validity",
      "fetch_permitted_data",
      "save_snapshots",
      "compare_previous_snapshots",
      "record_detected_changes",
      "generate_gemini_report_if_appropriate",
      "create_notifications",
    ],
    timestamp: new Date().toISOString(),
  });
}
