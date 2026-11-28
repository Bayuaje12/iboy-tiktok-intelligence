import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bell,
  BrainCircuit,
  Database,
  Lock,
  Radar,
} from "lucide-react";
import { AppFooter } from "@/components/layout/app-footer";

const features = [
  {
    icon: Radar,
    title: "Multi-Target Tracking",
    text: "Manage multiple authorized TikTok targets, track sync status, and keep each target isolated.",
    tone: "bg-accent-yellow",
  },
  {
    icon: BarChart3,
    title: "Snapshot Analytics",
    text: "Store profile and video snapshots, compare changes over time, and inspect historical deltas.",
    tone: "bg-accent-emerald",
  },
  {
    icon: BrainCircuit,
    title: "Gemini Intelligence",
    text: "Generate structured reports that separate facts, hypotheses, and uncertainty.",
    tone: "bg-accent-purple text-white",
  },
  {
    icon: Bell,
    title: "Change Alerts",
    text: "Capture new videos, profile changes, sync failures, and OAuth issues as notifications.",
    tone: "bg-white",
  },
  {
    icon: Database,
    title: "Supabase Backbone",
    text: "PostgreSQL schema, RLS, audit logs, and job records designed for real operations.",
    tone: "bg-accent-yellow",
  },
  {
    icon: Lock,
    title: "Responsible Data Use",
    text: "Only authorized, API-permitted public data. No scraping, no private access, no fabricated claims.",
    tone: "bg-accent-emerald",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <header className="border-b-2 border-border bg-bg-soft px-4 py-4 md:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="border-2 border-border bg-accent-yellow px-2 py-1 font-display text-sm font-bold shadow-brutal-sm">
              IBOY
            </div>
            <div>
              <p className="font-display text-lg font-bold leading-none">TIKTOK INTELLIGENCE</p>
              <p className="text-xs text-ink-muted">Developed by Bayu</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/login" className="nb-btn nb-btn-secondary text-sm">Login</Link>
            <Link href="/dashboard" className="nb-btn nb-btn-primary text-sm">
              Open Dashboard <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="border-b-2 border-border px-4 py-16 md:px-8 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <p className="mb-4 inline-block border-2 border-border bg-accent-emerald px-3 py-1 font-display text-sm font-bold shadow-brutal-sm">
                PUBLIC ANALYTICS PLATFORM
              </p>
              <h1 className="max-w-4xl font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight md:text-7xl">
                Understand
                <span className="mt-2 block bg-accent-yellow px-2 shadow-brutal-sm">Public Trends.</span>
                <span className="mt-2 block">Powered by Gemini.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base text-ink-muted md:text-lg">
                IBOY TIKTOK INTELLIGENCE helps teams monitor authorized TikTok public data, store snapshots,
                detect changes, and generate AI reports with clear facts, hypotheses, and uncertainty.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/register" className="nb-btn nb-btn-primary">Create Account</Link>
                <Link href="/about" className="nb-btn nb-btn-secondary">About Developer</Link>
              </div>
              <p className="mt-4 text-xs font-medium text-ink-muted">
                No scraping. No private data access. No fabricated analytics.
              </p>
            </div>

            <div className="nb-card bg-white p-5">
              <div className="mb-4 flex items-center justify-between border-b-2 border-border pb-3">
                <p className="font-display font-bold uppercase">Platform Signal</p>
                <span className="nb-badge bg-accent-emerald">Mock Ready</span>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-2 border-border bg-bg p-3">
                  <span className="font-semibold">Targets</span><span className="font-display font-bold">3</span>
                </div>
                <div className="flex justify-between border-2 border-border bg-bg p-3">
                  <span className="font-semibold">Snapshots</span><span className="font-display font-bold">Tracked</span>
                </div>
                <div className="flex justify-between border-2 border-border bg-bg p-3">
                  <span className="font-semibold">AI Reports</span><span className="font-display font-bold">Gemini</span>
                </div>
                <div className="flex justify-between border-2 border-border bg-accent-purple p-3 text-white">
                  <span className="font-semibold">Sync Cadence</span><span className="font-display font-bold">15 min</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-14 md:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="font-display text-sm font-bold uppercase text-ink-muted">Core Capabilities</p>
                <h2 className="font-display text-3xl font-bold uppercase md:text-4xl">Built for real operations</h2>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <article key={f.title} className="nb-card nb-card-hover p-5">
                    <div className={`mb-4 inline-flex border-2 border-border p-2 shadow-brutal-sm ${f.tone}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold">{f.title}</h3>
                    <p className="mt-2 text-sm text-ink-muted">{f.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  );
}
