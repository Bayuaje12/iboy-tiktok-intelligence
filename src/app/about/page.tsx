import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AboutPage() {
  return (
    <AppShell>
      <PageHeader eyebrow="Identity" title="About" description="Project identity, developer profile, and responsible data-use boundaries." />
      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>IBOY TIKTOK INTELLIGENCE</CardTitle><Badge tone="purple">Powered by Gemini</Badge></CardHeader>
          <p className="text-sm text-ink-muted">
            A Social Media Public Analytics platform for managing authorized TikTok targets, storing snapshots,
            detecting changes, and generating structured AI reports.
          </p>
          <div className="mt-4 space-y-2 text-sm">
            <div className="border-2 border-border bg-bg p-3"><span className="font-semibold">Tagline:</span> Understand Public Trends. Powered by Gemini.</div>
            <div className="border-2 border-border bg-bg p-3"><span className="font-semibold">Platform:</span> Next.js, Supabase, Gemini, TikTok Official API, Vercel.</div>
          </div>
        </Card>

        <Card>
          <CardHeader><CardTitle>Developer Profile</CardTitle><Badge tone="yellow">Bayu</Badge></CardHeader>
          <div className="space-y-3 text-sm">
            <div className="border-2 border-border bg-accent-yellow/20 p-4">
              <p className="font-display text-2xl font-bold">Bayu</p>
              <p className="text-ink-muted">Developer of IBOY TIKTOK INTELLIGENCE</p>
            </div>
            <div className="border-2 border-border bg-white p-3"><span className="font-semibold">TikTok Developer:</span> @xiao_bayu</div>
            <a
              href="https://whatsapp.com/channel/0029VbDBvM5DOQIeIJOUIz2a"
              target="_blank"
              rel="noopener noreferrer"
              className="block border-2 border-border bg-accent-emerald p-3 font-semibold underline decoration-2"
            >
              WhatsApp Channel: whatsapp.com/channel/0029VbDBvM5DOQIeIJOUIz2a
            </a>
          </div>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader><CardTitle>Responsible Data Boundaries</CardTitle></CardHeader>
        <ul className="list-inside list-disc space-y-1 text-sm text-ink-muted">
          <li>Only authorized, API-permitted public data is collected and displayed.</li>
          <li>No scraping that violates TikTok terms.</li>
          <li>No DM, password, private activity, or private location access.</li>
          <li>No fabricated data or unsupported conclusions about personal relationships.</li>
          <li>Unavailable fields are clearly marked as unavailable.</li>
        </ul>
      </Card>
    </AppShell>
  );
}
