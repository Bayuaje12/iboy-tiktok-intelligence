import Link from "next/link";
import { Activity, BrainCircuit, Database, Radar, RefreshCw, Video } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EngagementChart } from "@/components/charts/engagement-chart";
import { getChanges, getDashboardStats, getNotifications, getTargets } from "@/lib/data/store";

export default async function DashboardPage() {
  const [stats, changes, notifications, targets] = await Promise.all([
    getDashboardStats(),
    getChanges(),
    getNotifications(),
    getTargets(),
  ]);

  return (
    <AppShell>
      <PageHeader
        eyebrow="Control Center"
        title="Dashboard"
        description="Monitor authorized targets, snapshot changes, sync health, and Gemini intelligence status."
        actions={
          <Link href="/targets" className="nb-btn nb-btn-primary text-sm">
            <Radar className="h-4 w-4" /> Manage Targets
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Connected Accounts" value={stats.connectedAccounts} icon={Database} tone="yellow" detail="TikTok OAuth" />
        <StatCard label="Total Targets" value={stats.totalTargets} icon={Radar} tone="emerald" detail="Multi-target manager" />
        <StatCard label="Latest Videos" value={stats.latestVideos} icon={Video} tone="purple" detail="Snapshot records" />
        <StatCard label="Detected Changes" value={stats.detectedChanges} icon={Activity} tone="white" detail="Compared snapshots" />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Engagement Overview</CardTitle>
              <p className="text-sm text-ink-muted">Sample chart from stored snapshot data (mock mode until API credentials are configured).</p>
            </div>
            <Badge tone="yellow">Recharts</Badge>
          </CardHeader>
          <EngagementChart />
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Status</CardTitle>
          </CardHeader>
          <div className="space-y-3 text-sm">
            <StatusRow label="Gemini AI" value={stats.geminiStatus} ok={stats.geminiStatus === "ready"} />
            <StatusRow label="TikTok API" value={stats.tiktokStatus} ok={stats.tiktokStatus === "ready"} />
            <div className="flex items-center justify-between border-2 border-border bg-bg p-3">
              <span className="font-semibold">Last Sync</span>
              <span className="font-display font-bold">{stats.lastSyncAt ? new Date(stats.lastSyncAt).toLocaleString() : "Never"}</span>
            </div>
            <div className="flex items-center justify-between border-2 border-border bg-bg p-3">
              <span className="font-semibold">Sync Cadence</span>
              <span className="font-display font-bold">15 min</span>
            </div>
            <div className="border-2 border-border bg-accent-purple/10 p-3 text-xs text-ink-muted">
              <p className="font-semibold text-ink">Data integrity rule</p>
              <p>Only authorized/permitted public data is displayed. Unavailable fields are marked unavailable, never fabricated.</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Changes</CardTitle>
            <Link href="/analytics" className="text-sm font-semibold underline decoration-2">View analytics</Link>
          </CardHeader>
          <div className="space-y-3">
            {changes.slice(0, 4).map((c) => (
              <div key={c.id} className="border-2 border-border bg-white p-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone={c.type === "video" ? "purple" : c.type === "stats" ? "emerald" : "yellow"}>{c.type}</Badge>
                  <span className="text-xs text-ink-muted">{new Date(c.detectedAt).toLocaleString()}</span>
                </div>
                <p className="mt-2 text-sm font-medium">{c.summary}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Notifications</CardTitle>
            <Link href="/notifications" className="text-sm font-semibold underline decoration-2">Open center</Link>
          </CardHeader>
          <div className="space-y-3">
            {notifications.slice(0, 4).map((n) => (
              <div key={n.id} className="border-2 border-border bg-white p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold">{n.title}</p>
                  {!n.read ? <Badge tone="yellow">New</Badge> : <Badge>Read</Badge>}
                </div>
                <p className="mt-1 text-sm text-ink-muted">{n.message}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Targets Snapshot</CardTitle>
          <Link href="/targets" className="text-sm font-semibold underline decoration-2">Manage</Link>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="nb-table">
            <thead>
              <tr>
                <th>Alias</th>
                <th>Username</th>
                <th>Status</th>
                <th>Sync</th>
                <th>Last Sync</th>
              </tr>
            </thead>
            <tbody>
              {targets.map((t) => (
                <tr key={t.id}>
                  <td className="font-semibold">
                    <Link href={`/targets/${t.id}`} className="underline decoration-2">{t.alias}</Link>
                  </td>
                  <td>@{t.tiktokUsername}</td>
                  <td><Badge tone={t.status === "active" ? "emerald" : t.status === "pending_auth" ? "yellow" : "danger"}>{t.status}</Badge></td>
                  <td><Badge tone={t.syncStatus === "success" ? "emerald" : t.syncStatus === "failed" ? "danger" : "neutral"}>{t.syncStatus}</Badge></td>
                  <td>{t.lastSyncAt ? new Date(t.lastSyncAt).toLocaleString() : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </AppShell>
  );
}

function StatusRow({ label, value, ok }: { label: string; value: string; ok: boolean }) {
  return (
    <div className="flex items-center justify-between border-2 border-border bg-bg p-3">
      <span className="flex items-center gap-2 font-semibold">
        {label === "Gemini AI" ? <BrainCircuit className="h-4 w-4" /> : <RefreshCw className="h-4 w-4" />}
        {label}
      </span>
      <Badge tone={ok ? "emerald" : "yellow"}>{value.replace("_", " ")}</Badge>
    </div>
  );
}
