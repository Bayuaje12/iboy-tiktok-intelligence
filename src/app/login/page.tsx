import Link from "next/link";
import { AppFooter } from "@/components/layout/app-footer";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 px-4 py-10 md:py-16">
        <div className="mx-auto max-w-md">
          <Link href="/" className="mb-6 inline-block border-2 border-border bg-accent-yellow px-2 py-1 font-display text-sm font-bold shadow-brutal-sm">IBOY</Link>
          <h1 className="font-display text-4xl font-bold uppercase">Login</h1>
          <p className="mt-2 text-sm text-ink-muted">Access your IBOY TIKTOK INTELLIGENCE dashboard.</p>
          <div className="mt-6 nb-card p-5 bg-bg-soft">
            <LoginForm />
          </div>
          <p className="mt-4 text-sm">No account? <Link href="/register" className="font-semibold underline decoration-2">Register</Link></p>
        </div>
      </main>
      <AppFooter />
    </div>
  );
}
