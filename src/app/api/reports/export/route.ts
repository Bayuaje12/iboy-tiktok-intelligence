import { NextResponse } from "next/server";
import { getReports } from "@/lib/data/store";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const format = searchParams.get("format") ?? "json";
  const reports = await getReports();

  if (format === "csv") {
    const header = ["id", "kind", "title", "summary", "createdAt"];
    const rows = reports.map((r) => [r.id, r.kind, r.title, r.summary, r.createdAt].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));
    const csv = [header.join(","), ...rows].join("\n");
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": "attachment; filename=iboy-reports.csv",
      },
    });
  }

  return NextResponse.json({ reports, exportedAt: new Date().toISOString() }, {
    headers: { "Content-Disposition": "attachment; filename=iboy-reports.json" },
  });
}
