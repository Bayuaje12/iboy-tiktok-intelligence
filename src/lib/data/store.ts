import {
  mockAccounts,
  mockChanges,
  mockDashboardStats,
  mockNotifications,
  mockProfileSnapshots,
  mockReports,
  mockTargets,
  mockVideos,
} from "@/lib/mock/data";
import { hasGemini, hasTikTok, isMockMode } from "@/lib/env";
import type { DashboardStats, Target } from "@/types";

export async function getDashboardStats(): Promise<DashboardStats> {
  const base = { ...mockDashboardStats };
  base.geminiStatus = hasGemini() ? "ready" : isMockMode() ? "mock" : "missing_key";
  base.tiktokStatus = hasTikTok() ? "ready" : isMockMode() ? "mock" : "missing_credentials";
  return base;
}

export async function getTargets() { return mockTargets; }
export async function getTarget(id: string): Promise<Target | undefined> { return mockTargets.find((t) => t.id === id); }
export async function getAccounts() { return mockAccounts; }
export async function getProfileSnapshots(targetId?: string) {
  return targetId ? mockProfileSnapshots.filter((p) => p.targetId === targetId) : mockProfileSnapshots;
}
export async function getVideos(targetId?: string) {
  return targetId ? mockVideos.filter((v) => v.targetId === targetId) : mockVideos;
}
export async function getChanges(targetId?: string) {
  return targetId ? mockChanges.filter((c) => c.targetId === targetId) : mockChanges;
}
export async function getNotifications() { return mockNotifications; }
export async function getReports(targetId?: string) {
  return targetId ? mockReports.filter((r) => r.targetId === targetId) : mockReports;
}
