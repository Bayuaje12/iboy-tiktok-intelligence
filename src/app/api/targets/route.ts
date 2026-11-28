import { NextResponse } from "next/server";
import { z } from "zod";
import { getTargets } from "@/lib/data/store";

const createSchema = z.object({
  alias: z.string().min(2).max(80),
  tiktokUsername: z.string().min(1).max(80),
});

export async function GET() {
  const targets = await getTargets();
  return NextResponse.json({ targets });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", details: parsed.error.flatten().fieldErrors }, { status: 400 });
  }
  // In mock mode/no DB, return a simulated created target. Real implementation should persist to Supabase.
  const target = {
    id: `tgt_${Date.now()}`,
    alias: parsed.data.alias,
    tiktokUsername: parsed.data.tiktokUsername.replace(/^@/, ""),
    status: "pending_auth",
    syncStatus: "idle",
    createdAt: new Date().toISOString(),
    persisted: false,
    note: "Mock response. Configure Supabase to persist targets.",
  };
  return NextResponse.json({ target }, { status: 201 });
}
