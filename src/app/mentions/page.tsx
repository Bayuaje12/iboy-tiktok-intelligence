import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function MentionsPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Public Signals"
        title="Mentions & Comments"
        description="Architecture for public comment/mention analytics. Enabled only when a legitimate API or authorized data source provides required fields."
      />
      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Module Status</CardTitle><Badge tone="yellow">Awaiting Authorized Source</Badge></CardHeader>
          <div className="space-y-3 text-sm">
            <p>This module is intentionally gated. It will only display data from legitimate, authorized sources with required fields.</p>
            <ul className="list-inside list-disc space-y-1 text-ink-muted">
              <li>Public comments: requires approved API/data source with comment fields.</li>
              <li>Mentions: requires authorized source with mention metadata.</li>
              <li>Hashtag frequency & repeated public usernames: computed only from available datasets.</li>
            </ul>
            <div className="border-2 border-border bg-accent-yellow/20 p-3 font-medium">
              No unavailable data is fabricated. When data is unavailable, the UI shows the limitation and source requirement.
            </div>
          </div>
        </Card>
        <Card>
          <CardHeader><CardTitle>Planned Data Contract</CardTitle><Badge>Schema Ready</Badge></CardHeader>
          <div className="overflow-x-auto">
            <table className="nb-table">
              <thead><tr><th>Field</th><th>Source</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td>comment_text</td><td>Authorized API</td><td><Badge tone="yellow">Pending</Badge></td></tr>
                <tr><td>comment_author</td><td>Authorized API</td><td><Badge tone="yellow">Pending</Badge></td></tr>
                <tr><td>mention_handle</td><td>Authorized API</td><td><Badge tone="yellow">Pending</Badge></td></tr>
                <tr><td>hashtag</td><td>Video caption/dataset</td><td><Badge tone="emerald">Ready</Badge></td></tr>
                <tr><td>retrieved_at</td><td>System</td><td><Badge tone="emerald">Ready</Badge></td></tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
