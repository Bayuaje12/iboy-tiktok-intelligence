import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { TargetManager } from "@/components/targets/target-manager";
import { getTargets } from "@/lib/data/store";

export default async function TargetsPage() {
  const targets = await getTargets();
  return (
    <AppShell>
      <PageHeader
        eyebrow="Multi-Target"
        title="Targets"
        description="Add, edit, and monitor authorized TikTok targets. Data access is limited to authorized/permitted public fields."
      />
      <TargetManager initialTargets={targets} />
    </AppShell>
  );
}
