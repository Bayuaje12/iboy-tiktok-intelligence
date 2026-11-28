import type { LucideIcon } from "lucide-react";
import { Card } from "./card";
import { cn } from "@/lib/utils/cn";

export function StatCard({
  label,
  value,
  icon: Icon,
  tone = "yellow",
  detail,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone?: "yellow" | "purple" | "emerald" | "white";
  detail?: string;
}) {
  const toneMap = {
    yellow: "bg-accent-yellow",
    purple: "bg-accent-purple text-white",
    emerald: "bg-accent-emerald",
    white: "bg-white",
  } as const;
  return (
    <Card className="p-0 overflow-hidden">
      <div className="flex items-stretch">
        <div className={cn("flex w-16 items-center justify-center border-r-2 border-border", toneMap[tone])}>
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex-1 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-ink-muted">{label}</p>
          <p className="mt-1 font-display text-2xl font-bold leading-none">{value}</p>
          {detail ? <p className="mt-1 text-xs text-ink-muted">{detail}</p> : null}
        </div>
      </div>
    </Card>
  );
}
