import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EngagementChart } from "@/components/charts/engagement-chart";
import { getChanges, getProfileSnapshots, getTargets } from "@/lib/data/store";

export default async function AnalyticsPage() {
  const [targets, profiles, changes] = await Promise.all([getTargets(), getProfileSnapshots(), getChanges()]);
  return (
    <AppShell>
      <PageHeader eyebrow="Insights" title="Analytics" description="Compare snapshots, inspect profile metrics, and review detected public-data changes." />
      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader><CardTitle>Engagement Trend</CardTitle><Badge tone="yellow">Snapshot-based</Badge></CardHeader>
          <EngagementChart />
        </Card>
        <Card>
          <CardHeader><CardTitle>Change Summary</CardTitle></CardHeader>
          <div className="space-y-3">
            {changes.map((c) => (
              <div key={c.id} className="border-2 border-border p-3 text-sm">
                <div className="flex justify-between"><span className="font-semibold capitalize">{c.field}</span><Badge tone="emerald">{c.type}</Badge></div>
                <p className="text-ink-muted">{c.summary}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <Card className="mt-6">
        <CardHeader><CardTitle>Profile Analytics (Authorized/Available Fields)</CardTitle></CardHeader>
        <div className="overflow-x-auto">
          <table className="nb-table">
            <thead><tr><th>Target</th><th>Followers</th><th>Following</th><th>Likes</th><th>Videos</th><th>Captured</th></tr></thead>
            <tbody>
              {profiles.map((p) => {
                const target = targets.find((t) => t.id === p.targetId);
                return (
                  <tr key={p.id}>
                    <td className="font-semibold">{target?.alias ?? p.username}</td>
                    <td>{p.followersCount ?? "Unavailable"}</td>
                    <td>{p.followingCount ?? "Unavailable"}</td>
                    <td>{p.likesCount ?? "Unavailable"}</td>
                    <td>{p.videoCount ?? "Unavailable"}</td>
                    <td>{new Date(p.capturedAt).toLocaleString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </AppShell>
  );
}
