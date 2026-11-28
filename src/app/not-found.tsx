import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="nb-card bg-bg-soft p-8">
        <p className="font-display text-6xl font-bold">404</p>
        <h1 className="mt-2 font-display text-2xl font-bold uppercase">Page Not Found</h1>
        <p className="mt-2 text-sm text-ink-muted">The page you requested does not exist in IBOY TIKTOK INTELLIGENCE.</p>
        <Link href="/dashboard" className="nb-btn nb-btn-primary mt-6">Go to Dashboard</Link>
      </div>
    </div>
  );
}
