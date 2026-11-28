import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getReports } from "@/lib/data/store";

export default async function ReportsPage() {
  const reports = await getReports();
  return (
    <AppShell>
      <PageHeader
        eyebrow="Gemini AI"
        title="Reports"
        description="Structured AI reports with facts, hypotheses, uncertainties, and recommendations. Export CSV/JSON via API endpoints."
        actions={<a href="/api/reports/export?format=json" className="nb-btn nb-btn-secondary text-sm">Export JSON</a>}
      />
      <div className="space-y-4">
        {reports.map((r) => (
          <Card key={r.id}>
            <CardHeader>
              <div>
                <CardTitle>{r.title}</CardTitle>
                <p className="text-xs text-ink-muted">{new Date(r.createdAt).toLocaleString()} · model: {r.rawModel ?? "n/a"}</p>
              </div>
              <Badge tone="purple">{r.kind}</Badge>
            </CardHeader>
            <p className="mb-4 text-sm">{r.summary}</p>
            <div className="grid gap-3 md:grid-cols-2">
              <Section title="Facts" items={r.facts} tone="emerald" />
              <Section title="Hypotheses" items={r.hypotheses} tone="yellow" />
              <Section title="Uncertainties" items={r.uncertainties} tone="neutral" />
              <Section title="Recommendations" items={r.recommendations} tone="purple" />
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}

function Section({ title, items, tone }: { title: string; items: string[]; tone: "emerald" | "yellow" | "neutral" | "purple" }) {
  return (
    <div className="border-2 border-border bg-white p-3">
      <div className="mb-2"><Badge tone={tone}>{title}</Badge></div>
      <ul className="list-inside list-disc space-y-1 text-sm text-ink-muted">
        {items.map((i, idx) => <li key={idx}>{i}</li>)}
      </ul>
    </div>
  );
}
