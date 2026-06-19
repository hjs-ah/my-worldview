"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { DOMAINS } from "@/lib/domains";

const STATUS_OPTIONS = ["🟢 Live", "🔵 Active", "🔵 In Progress", "🟡 Planning", "🔴 Build Error", "✅ Complete"];

export function IntakeForm({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: () => void;
}) {
  const [project, setProject] = useState("");
  const [domain, setDomain] = useState(DOMAINS[0].notionOption);
  const [status, setStatus] = useState(STATUS_OPTIONS[2]);
  const [focusArea, setFocusArea] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!project.trim()) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ project, domain, status, focusArea, notes }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Request failed (${res.status})`);
      }
      setProject("");
      setFocusArea("");
      setNotes("");
      onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-b border-border px-6 py-4 flex flex-col gap-3 bg-background-raised"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-foreground-faint">
          New entry — writes directly to your Domain Projects Tracker in Notion
        </span>
        <button type="button" onClick={onClose} aria-label="Close" className="text-foreground-faint hover:text-foreground">
          <X size={14} strokeWidth={1.75} />
        </button>
      </div>

      <input
        autoFocus
        value={project}
        onChange={(e) => setProject(e.target.value)}
        placeholder="Project name"
        required
        className="bg-transparent text-[14px] font-medium outline-none placeholder:text-foreground-faint border-b border-border pb-2"
      />

      <div className="flex gap-2">
        <select
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          className="flex-1 bg-background border border-border rounded text-[12px] h-8 px-2 outline-none text-foreground-muted"
        >
          {DOMAINS.filter((d) => d.notionOption).map((d) => (
            <option key={d.id} value={d.notionOption}>
              {d.label}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="flex-1 bg-background border border-border rounded text-[12px] h-8 px-2 outline-none text-foreground-muted"
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <input
        value={focusArea}
        onChange={(e) => setFocusArea(e.target.value)}
        placeholder="Focus area (what is this project for?)"
        className="bg-transparent text-[13px] outline-none placeholder:text-foreground-faint"
      />

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Where things left off, next steps, who it affects…"
        rows={3}
        className="bg-transparent text-[13px] font-[family-name:var(--font-body)] leading-relaxed outline-none placeholder:text-foreground-faint resize-none"
      />

      {error && <div className="text-[12px] text-foreground-muted">{error}</div>}

      <div className="flex justify-end gap-2 pt-1">
        <button type="button" onClick={onClose} className="h-7 px-3 text-[12px] text-foreground-muted hover:text-foreground transition-colors">
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving || !project.trim()}
          className="h-7 px-3 text-[12px] bg-foreground text-background hover:opacity-85 transition-opacity disabled:opacity-40"
        >
          {saving ? "Saving…" : "Save to Notion"}
        </button>
      </div>
    </form>
  );
}
