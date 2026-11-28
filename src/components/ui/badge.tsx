import { cn } from "@/lib/utils/cn";

type Tone = "yellow" | "purple" | "emerald" | "danger" | "neutral";

const tones: Record<Tone, string> = {
  yellow: "bg-accent-yellow text-ink",
  purple: "bg-accent-purple text-white",
  emerald: "bg-accent-emerald text-ink",
  danger: "bg-danger text-white",
  neutral: "bg-white text-ink",
};

export function Badge({ children, tone = "neutral", className }: { children: React.ReactNode; tone?: Tone; className?: string }) {
  return <span className={cn("nb-badge", tones[tone], className)}>{children}</span>;
}
