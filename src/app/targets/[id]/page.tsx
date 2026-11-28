import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getChanges, getProfileSnapshots, getReports, getTarget, getVideos } from "@/lib/data/store";

export default async function TargetDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const target = await getTarget(id);
  if (!target) notFound();
  const [profiles, videos, changes, reports] = await Promise.all([
    getProfileSnapshots(id),
    getVideos(id),
    getChanges(id),
    getReports(id),
  ]);
  const profile = profiles[0];

  return (
    <AppShell>
      <PageHeader
        eyebrow="Target Detail"
        title={target.alias}
        description={`@${target.tiktokUsername} · Individual dashboard, snapshot history, and reports.`}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <InfoCard label="Status" value={target.status} />
        <InfoCard label="Sync" value={target.syncStatus} />
        <InfoCard label="Videos Tracked" value={String(videos.length)} />
        <InfoCard label="Changes" value={String(changes.length)} />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Profile Snapshot</CardTitle><Badge tone="yellow">{profile?.source ?? "no data"}</Badge></CardHeader>
          {profile ? (
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div><dt className="text-ink-muted">Username</dt><dd className="font-semibold">@{profile.username}</dd></div>
              <div><dt className="text-ink-muted">Display Name</dt><dd className="font-semibold">{profile.displayName}</dd></div>
              <div><dt className="text-ink-muted">Followers</dt><dd className="font-semibold">{profile.followersCount ?? "Unavailable"}</dd></div>
              <div><dt className="text-ink-muted">Likes</dt><dd className="font-semibold">{profile.likesCount ?? "Unavailable"}</dd></div>
              <div><dt className="text-ink-muted">Videos</dt><dd className="font-semibold">{profile.videoCount ?? "Unavailable"}</dd></div>
              <div><dt className="text-ink-muted">Verified</dt><dd className="font-semibold">{profile.isVerified === undefined ? "Unavailable" : profile.isVerified ? "Yes" : "No"}</dd></div>
              <div className="col-span-2"><dt className="text-ink-muted">Bio</dt><dd className="font-semibold">{profile.bio || "Unavailable"}</dd></div>
              <div className="col-span-2"><dt className="text-ink-muted">Captured</dt><dd className="font-semibold">{new Date(profile.capturedAt).toLocaleString()}</dd></div>
            </dl>
          ) : <p className="text-sm text-ink-muted">No snapshot available. Connect OAuth and run sync.</p>}
        </Card>

        <Card>
          <CardHeader><CardTitle>Detected Changes</CardTitle></CardHeader>
          <div className="space-y-2">
            {changes.map((c) => (
              <div key={c.id} className="border-2 border-border bg-white p-3 text-sm">
                <div className="flex justify-between gap-2"><Badge tone="emerald">{c.type}</Badge><span className="text-xs text-ink-muted">{new Date(c.detectedAt).toLocaleString()}</span></div>
                <p className="mt-1">{c.summary}</p>
              </div>
            ))}
            {changes.length === 0 && <p className="text-sm text-ink-muted">No changes detected yet.</p>}
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Video Snapshots</CardTitle></CardHeader>
          <div className="overflow-x-auto">
            <table className="nb-table">
              <thead><tr><th>Video</th><th>Views</th><th>Likes</th><th>Comments</th></tr></thead>
              <tbody>
                {videos.map((v) => (
                  <tr key={v.id}>
                    <td className="max-w-[280px] truncate font-medium">{v.caption || v.videoId}</td>
                    <td>{v.viewCount ?? "—"}</td>
                    <td>{v.likeCount ?? "—"}</td>
                    <td>{v.commentCount ?? "—"}</td>
                  </tr>
                ))}
                {videos.length === 0 && <tr><td colSpan={4} className="py-6 text-center text-ink-muted">No video snapshots.</td></tr>}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <CardHeader><CardTitle>AI Reports</CardTitle></CardHeader>
          <div className="space-y-3">
            {reports.map((r) => (
              <div key={r.id} className="border-2 border-border bg-white p-3">
                <div className="flex items-center justify-between"><p className="font-semibold">{r.title}</p><Badge tone="purple">{r.kind}</Badge></div>
                <p className="mt-1 text-sm text-ink-muted">{r.summary}</p>
              </div>
            ))}
            {reports.length === 0 && <p className="text-sm text-ink-muted">No reports generated for this target yet.</p>}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <Card className="p-4">
      <p className="text-xs font-bold uppercase tracking-wide text-ink-muted">{label}</p>
      <p className="mt-1 font-display text-xl font-bold capitalize">{value.replace("_", " ")}</p>
    </Card>
  );
}
