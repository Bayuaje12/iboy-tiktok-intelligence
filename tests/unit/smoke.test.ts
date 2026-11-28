import { describe, expect, it } from "vitest";
import { mockTargets, mockReports, mockDashboardStats } from "@/lib/mock/data";
import { TIKTOK_DATA_POLICY } from "@/lib/tiktok/oauth";

describe("mock data integrity", () => {
  it("has targets with required fields", () => {
    expect(mockTargets.length).toBeGreaterThan(0);
    for (const t of mockTargets) {
      expect(t.id).toBeTruthy();
      expect(t.alias).toBeTruthy();
      expect(t.tiktokUsername).toBeTruthy();
    }
  });

  it("reports separate facts/hypotheses/uncertainties", () => {
    for (const r of mockReports) {
      expect(Array.isArray(r.facts)).toBe(true);
      expect(Array.isArray(r.hypotheses)).toBe(true);
      expect(Array.isArray(r.uncertainties)).toBe(true);
      expect(Array.isArray(r.recommendations)).toBe(true);
    }
  });

  it("dashboard stats have status fields", () => {
    expect(mockDashboardStats.totalTargets).toBeGreaterThan(0);
    expect(["ready", "missing_key", "mock"]).toContain(mockDashboardStats.geminiStatus);
  });
});

describe("tiktok data policy", () => {
  it("forbids scraping and private data access", () => {
    expect(TIKTOK_DATA_POLICY.forbidden.join(" ").toLowerCase()).toContain("scraping");
    expect(TIKTOK_DATA_POLICY.forbidden.join(" ").toLowerCase()).toContain("dms");
    expect(TIKTOK_DATA_POLICY.forbidden.join(" ").toLowerCase()).toContain("fabricated");
  });
});
