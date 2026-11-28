"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Target,
  BarChart3,
  Video,
  AtSign,
  Bell,
  FileText,
  Settings,
  Info,
  LogIn,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/targets", label: "Targets", icon: Target },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/videos", label: "Videos", icon: Video },
  { href: "/mentions", label: "Mentions", icon: AtSign },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/reports", label: "Reports", icon: FileText },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/about", label: "About", icon: Info },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="flex w-full flex-col border-b-2 border-border bg-bg-soft md:fixed md:inset-y-0 md:w-64 md:border-b-0 md:border-r-2">
      <div className="border-b-2 border-border p-5">
        <Link href="/dashboard" className="block">
          <div className="inline-block border-2 border-border bg-accent-yellow px-2 py-1 font-display text-xs font-bold shadow-brutal-sm">
            IBOY
          </div>
          <h1 className="mt-3 font-display text-xl font-bold leading-tight">
            TIKTOK
            <br />
            INTELLIGENCE
          </h1>
          <p className="mt-2 text-xs font-medium text-ink-muted">
            Understand Public Trends. Powered by Gemini.
          </p>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto p-3" aria-label="Main navigation">
        <ul className="space-y-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 border-2 px-3 py-2 text-sm font-semibold transition-colors",
                    active
                      ? "border-border bg-accent-yellow shadow-brutal-sm"
                      : "border-transparent hover:border-border hover:bg-accent-yellow/20"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t-2 border-border p-4 text-xs">
        <div className="nb-card bg-white p-3 shadow-brutal-sm">
          <p className="font-display font-bold">Developed by Bayu</p>
          <p className="mt-1 text-ink-muted">TikTok: @xiao_bayu</p>
          <a
            href="https://whatsapp.com/channel/0029VbDBvM5DOQIeIJOUIz2a"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 font-semibold underline decoration-2 underline-offset-2"
          >
            WhatsApp Channel
          </a>
        </div>
        <Link href="/login" className="mt-3 flex items-center gap-2 px-1 font-semibold text-ink-muted hover:text-ink">
          <LogIn className="h-4 w-4" /> Auth
        </Link>
      </div>
    </aside>
  );
}
