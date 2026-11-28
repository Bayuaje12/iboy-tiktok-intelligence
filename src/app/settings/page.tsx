import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getEnv, hasGemini, hasSupabaseAdmin, hasTikTok, isMockMode } from "@/lib/env";

export default function SettingsPage() {
  const env = getEnv();
  const mock = isMockMode();
  return (
    <AppShell>
      <PageHeader eyebrow="Configuration" title="Settings" description="Environment status, integration readiness, and sync configuration." />
      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Integration Status</CardTitle></CardHeader>
          <div className="space-y-3 text-sm">
            <Row label="Mode" value={mock ? "Mock / Setup" : "Configured"} ok={!mock} />
            <Row label="Supabase URL" value={env.NEXT_PUBLIC_SUPABASE_URL ? "Set" : "Missing"} ok={!!env.NEXT_PUBLIC_SUPABASE_URL} />
            <Row label="Supabase Anon Key" value={env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "Set" : "Missing"} ok={!!env.NEXT_PUBLIC_SUPABASE_ANON_KEY} />
            <Row label="Supabase Service Role" value={hasSupabaseAdmin() ? "Set" : "Missing"} ok={hasSupabaseAdmin()} />
            <Row label="Gemini API" value={hasGemini() ? "Set" : "Missing"} ok={hasGemini()} />
            <Row label="TikTok OAuth" value={hasTikTok() ? "Set" : "Missing"} ok={hasTikTok()} />
            <Row label="CRON_SECRET" value={env.CRON_SECRET ? "Set" : "Missing"} ok={!!env.CRON_SECRET} />
          </div>
        </Card>
        <Card>
          <CardHeader><CardTitle>Sync Configuration</CardTitle></CardHeader>
          <div className="space-y-3 text-sm">
            <div className="border-2 border-border bg-bg p-3"><span className="font-semibold">Intended interval:</span> 15 minutes</div>
            <div className="border-2 border-border bg-bg p-3"><span className="font-semibold">Scheduler:</span> Supabase Cron / Edge Function or secure server worker</div>
            <div className="border-2 border-border bg-bg p-3"><span className="font-semibold">Retry:</span> Exponential backoff + idempotency + job locking</div>
            <div className="border-2 border-border bg-bg p-3"><span className="font-semibold">Rate limits:</span> Respect TikTok API scopes and limits</div>
            <p className="text-xs text-ink-muted">Live data is not guaranteed unless TikTok API provides it and credentials/scopes are authorized.</p>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function Row({ label, value, ok }: { label: string; value: string; ok: boolean }) {
  return (
    <div className="flex items-center justify-between border-2 border-border bg-white p-3">
      <span className="font-semibold">{label}</span>
      <Badge tone={ok ? "emerald" : "yellow"}>{value}</Badge>
    </div>
  );
}
