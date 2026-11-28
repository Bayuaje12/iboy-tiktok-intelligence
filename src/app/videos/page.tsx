import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getTargets, getVideos } from "@/lib/data/store";

export default async function VideosPage() {
  const [videos, targets] = await Promise.all([getVideos(), getTargets()]);
  return (
    <AppShell>
      <PageHeader eyebrow="Content" title="Video Analytics" description="Public video snapshots with available engagement statistics and historical comparisons." />
      <Card>
        <CardHeader><CardTitle>Video Snapshots</CardTitle><Badge tone="purple">{videos.length} videos</Badge></CardHeader>
        <div className="overflow-x-auto">
          <table className="nb-table">
            <thead><tr><th>Target</th><th>Caption</th><th>Published</th><th>Views</th><th>Likes</th><th>Comments</th><th>Shares</th></tr></thead>
            <tbody>
              {videos.map((v) => {
                const target = targets.find((t) => t.id === v.targetId);
                return (
                  <tr key={v.id}>
                    <td className="font-semibold">{target?.alias ?? v.targetId}</td>
                    <td className="max-w-[260px] truncate">{v.caption || "Unavailable"}</td>
                    <td>{v.publishedAt ? new Date(v.publishedAt).toLocaleDateString() : "Unavailable"}</td>
                    <td>{v.viewCount ?? "—"}</td>
                    <td>{v.likeCount ?? "—"}</td>
                    <td>{v.commentCount ?? "—"}</td>
                    <td>{v.shareCount ?? "—"}</td>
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
