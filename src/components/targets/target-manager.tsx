"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Trash2, Pencil, Save, X } from "lucide-react";
import type { Target } from "@/types";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export function TargetManager({ initialTargets }: { initialTargets: Target[] }) {
  const [targets, setTargets] = useState<Target[]>(initialTargets);
  const [alias, setAlias] = useState("");
  const [username, setUsername] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editAlias, setEditAlias] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  function addTarget(e: React.FormEvent) {
    e.preventDefault();
    if (!alias.trim() || !username.trim()) return;
    const t: Target = {
      id: `tgt_${Date.now()}`,
      userId: "usr_1",
      alias: alias.trim(),
      tiktokUsername: username.trim().replace(/^@/, ""),
      status: "pending_auth",
      syncStatus: "idle",
      createdAt: new Date().toISOString(),
    };
    setTargets((prev) => [t, ...prev]);
    setAlias("");
    setUsername("");
    setMessage("Target added in mock mode. Connect TikTok OAuth to enable real sync.");
  }

  function removeTarget(id: string) {
    setTargets((prev) => prev.filter((t) => t.id !== id));
    setMessage("Target removed.");
  }

  function saveEdit(id: string) {
    setTargets((prev) => prev.map((t) => (t.id === id ? { ...t, alias: editAlias.trim() || t.alias } : t)));
    setEditingId(null);
    setMessage("Target alias updated.");
  }

  return (
    <div className="grid gap-4 xl:grid-cols-[360px_1fr]">
      <Card>
        <CardHeader><CardTitle>Add Target</CardTitle></CardHeader>
        <form onSubmit={addTarget} className="space-y-3">
          <div>
            <Label htmlFor="alias">Alias</Label>
            <Input id="alias" value={alias} onChange={(e) => setAlias(e.target.value)} placeholder="Brand Official" required />
          </div>
          <div>
            <Label htmlFor="username">TikTok Username</Label>
            <Input id="username" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="@username" required />
          </div>
          <Button type="submit" className="w-full"><Plus className="h-4 w-4" /> Add Target</Button>
          <p className="text-xs text-ink-muted">
            Adding a target does not grant private data access. Only authorized TikTok OAuth and permitted API scopes can be synced.
          </p>
        </form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Target List</CardTitle>
          <Badge tone="yellow">{targets.length} targets</Badge>
        </CardHeader>
        {message ? <div className="mb-3 border-2 border-border bg-accent-emerald/20 p-2 text-sm">{message}</div> : null}
        <div className="overflow-x-auto">
          <table className="nb-table">
            <thead><tr><th>Alias</th><th>Username</th><th>Status</th><th>Sync</th><th>Actions</th></tr></thead>
            <tbody>
              {targets.map((t) => (
                <tr key={t.id}>
                  <td>
                    {editingId === t.id ? (
                      <Input value={editAlias} onChange={(e) => setEditAlias(e.target.value)} className="py-1" />
                    ) : (
                      <Link href={`/targets/${t.id}`} className="font-semibold underline decoration-2">{t.alias}</Link>
                    )}
                  </td>
                  <td>@{t.tiktokUsername}</td>
                  <td><Badge tone={t.status === "active" ? "emerald" : t.status === "pending_auth" ? "yellow" : "danger"}>{t.status}</Badge></td>
                  <td><Badge tone={t.syncStatus === "success" ? "emerald" : t.syncStatus === "failed" ? "danger" : "neutral"}>{t.syncStatus}</Badge></td>
                  <td>
                    <div className="flex gap-2">
                      {editingId === t.id ? (
                        <>
                          <button className="nb-btn nb-btn-primary px-2 py-1" onClick={() => saveEdit(t.id)} aria-label="Save"><Save className="h-4 w-4" /></button>
                          <button className="nb-btn nb-btn-secondary px-2 py-1" onClick={() => setEditingId(null)} aria-label="Cancel"><X className="h-4 w-4" /></button>
                        </>
                      ) : (
                        <>
                          <button className="nb-btn nb-btn-secondary px-2 py-1" onClick={() => { setEditingId(t.id); setEditAlias(t.alias); }} aria-label="Edit"><Pencil className="h-4 w-4" /></button>
                          <button className="nb-btn bg-danger px-2 py-1 text-white" onClick={() => removeTarget(t.id)} aria-label="Remove"><Trash2 className="h-4 w-4" /></button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {targets.length === 0 && (
                <tr><td colSpan={5} className="py-8 text-center text-ink-muted">No targets yet. Add your first authorized target.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
