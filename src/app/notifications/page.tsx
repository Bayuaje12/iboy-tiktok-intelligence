import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getNotifications } from "@/lib/data/store";

const toneByType: Record<string, "yellow" | "purple" | "emerald" | "danger" | "neutral"> = {
  new_video: "purple",
  profile_changed: "yellow",
  stats_changed: "emerald",
  oauth_expired: "danger",
  sync_failed: "danger",
  report_ready: "emerald",
};

export default async function NotificationsPage() {
  const notifications = await getNotifications();
  return (
    <AppShell>
      <PageHeader eyebrow="Inbox" title="Notifications" description="Sync events, detected changes, OAuth issues, and AI report completions." />
      <Card>
        <CardHeader><CardTitle>Notification Center</CardTitle><Badge tone="yellow">{notifications.filter((n) => !n.read).length} unread</Badge></CardHeader>
        <div className="space-y-3">
          {notifications.map((n) => (
            <div key={n.id} className="border-2 border-border bg-white p-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={toneByType[n.type] ?? "neutral"}>{n.type.replace("_", " ")}</Badge>
                {!n.read && <Badge tone="yellow">Unread</Badge>}
                <span className="ml-auto text-xs text-ink-muted">{new Date(n.createdAt).toLocaleString()}</span>
              </div>
              <p className="mt-2 font-display font-bold">{n.title}</p>
              <p className="text-sm text-ink-muted">{n.message}</p>
            </div>
          ))}
        </div>
      </Card>
    </AppShell>
  );
}
