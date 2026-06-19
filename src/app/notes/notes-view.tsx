"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Plus, Trash2, ChevronLeft } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { useNotes } from "@/hooks/use-notes";
import { DOMAINS, type DomainId } from "@/lib/domains";
import { NoteComposer } from "@/app/notes/note-composer";
import { cn } from "@/lib/utils";
import type { Note } from "@/lib/notes-types";
import { EmptyNotebookIllustration } from "@/components/illustrations/empty-notebook";

function formatRelative(iso: string): string {
  const date = new Date(iso);
  const diffMs = Date.now() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${diffDay}d ago`;
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function isDomainId(value: string | null): value is DomainId {
  return DOMAINS.some((d) => d.id === value);
}

export function NotesView() {
  const { notes, loaded, add, remove } = useNotes();
  const searchParams = useSearchParams();
  const domainParam = searchParams.get("domain");
  const [composing, setComposing] = useState(false);
  // Lazy initializer: if the page was opened with ?domain=, start filtered
  // to it (e.g. linked from the home page's domain shortcuts). Otherwise
  // default to "all". This only reads the param once, on first render —
  // the filter chips below take over after that, which is the expected
  // behavior (URL sets the initial state, not a persistent binding).
  const [activeDomain, setActiveDomain] = useState<DomainId | "all">(() =>
    isDomainId(domainParam) ? domainParam : "all"
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const grouped = useMemo(() => {
    const filtered = activeDomain === "all" ? notes : notes.filter((n) => n.domain === activeDomain);
    const map = new Map<DomainId, Note[]>();
    for (const domain of DOMAINS) map.set(domain.id, []);
    for (const note of filtered) {
      map.get(note.domain)?.push(note);
    }
    return map;
  }, [notes, activeDomain]);

  const selected = notes.find((n) => n.id === selectedId) ?? null;
  // On mobile, list and detail are mutually exclusive full-width screens.
  // On sm+ they sit side by side regardless of selection.
  const showingDetailOnMobile = selected !== null;

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Notes"
        meta={`${notes.length}`}
        action={
          <button
            type="button"
            onClick={() => setComposing(true)}
            className="flex items-center gap-1.5 h-7 px-3 text-[12px] border border-border-strong rounded hover:bg-bg-muted transition-colors"
          >
            <Plus size={13} strokeWidth={2} />
            New note
          </button>
        }
      />

      {/* Domain filter row */}
      <div
        className={cn(
          "flex items-center gap-1 px-4 sm:px-6 py-2 border-b border-border overflow-x-auto",
          showingDetailOnMobile && "hidden sm:flex"
        )}
      >
        <FilterChip label="All" active={activeDomain === "all"} onClick={() => setActiveDomain("all")} />
        {DOMAINS.map((d) => (
          <FilterChip
            key={d.id}
            label={d.label}
            active={activeDomain === d.id}
            onClick={() => setActiveDomain(d.id)}
          />
        ))}
      </div>

      {composing && (
        <NoteComposer
          defaultDomain={activeDomain === "all" ? "general" : activeDomain}
          onCancel={() => setComposing(false)}
          onSave={async (input) => {
            await add(input);
            setComposing(false);
          }}
        />
      )}

      <div className="flex flex-1 min-h-0">
        {/* List, grouped by domain */}
        <div
          className={cn(
            "w-full sm:w-[280px] shrink-0 sm:border-r border-border overflow-y-auto",
            showingDetailOnMobile && "hidden sm:block"
          )}
        >
          {!loaded && (
            <div className="px-6 py-8 text-[12px] text-foreground-faint">Loading…</div>
          )}
          {loaded && notes.length === 0 && !composing && (
            <div className="px-6 py-8 text-[12px] text-foreground-faint leading-relaxed">
              No notes yet. Start with “New note” above — or tap the mic to
              capture one by voice.
            </div>
          )}
          {DOMAINS.map((domain) => {
            const domainNotes = grouped.get(domain.id) ?? [];
            if (domainNotes.length === 0) return null;
            const Icon = domain.icon;
            return (
              <div key={domain.id}>
                <div className="flex items-center gap-1.5 px-4 pt-3 pb-1.5 sticky top-0 bg-background">
                  <Icon size={11} strokeWidth={1.75} className="text-foreground-faint" />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-foreground-faint">
                    {domain.label}
                  </span>
                  <span className="font-mono text-[10px] text-foreground-faint ml-auto">
                    {domainNotes.length}
                  </span>
                </div>
                <div className="px-2">
                  {domainNotes.map((note) => (
                    <button
                      key={note.id}
                      type="button"
                      onClick={() => setSelectedId(note.id)}
                      className={cn(
                        "w-full text-left px-3 py-2 rounded-sm transition-colors",
                        selectedId === note.id ? "bg-bg-muted" : "hover:bg-bg-muted"
                      )}
                    >
                      <div className="text-[13px] sm:text-[12.5px] font-medium truncate">{note.title}</div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="font-mono text-[10px] text-foreground-faint">
                          {formatRelative(note.updatedAt)}
                        </span>
                        {note.tags.slice(0, 2).map((t) => (
                          <span key={t} className="font-mono text-[10px] text-foreground-faint">
                            #{t}
                          </span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Reading / detail pane */}
        <div
          className={cn(
            "flex-1 min-w-0 overflow-y-auto",
            !showingDetailOnMobile && "hidden sm:block"
          )}
        >
          {selected ? (
            <div className="px-4 sm:px-8 py-4 sm:py-6 max-w-[640px]">
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="flex sm:hidden items-center gap-1 text-[12px] text-foreground-muted mb-3 -ml-1 px-1 py-1"
              >
                <ChevronLeft size={15} strokeWidth={2} />
                Notes
              </button>
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-[16px] font-semibold leading-snug">{selected.title}</h2>
                <button
                  type="button"
                  onClick={async () => {
                    await remove(selected.id);
                    setSelectedId(null);
                  }}
                  aria-label="Delete note"
                  className="text-foreground-faint hover:text-foreground transition-colors p-1 shrink-0"
                >
                  <Trash2 size={14} strokeWidth={1.75} />
                </button>
              </div>
              <div className="flex items-center gap-2 mt-2 mb-5 flex-wrap">
                <span className="font-mono text-[10px] text-foreground-faint">
                  {new Date(selected.createdAt).toLocaleString(undefined, {
                    month: "short",
                    day: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                  })}
                </span>
                {selected.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] border border-border rounded px-1.5 py-0.5 text-foreground-muted"
                  >
                    #{t}
                  </span>
                ))}
              </div>
              <p className="text-[14px] font-[family-name:var(--font-body)] leading-relaxed whitespace-pre-wrap">
                {selected.body}
              </p>
            </div>
          ) : (
            <div className="hidden sm:flex flex-col items-center justify-center h-full gap-4 px-6">
              <EmptyNotebookIllustration className="w-28 h-auto text-foreground-faint" />
              <p className="text-[12.5px] text-foreground-faint">
                {notes.length > 0 ? "Select a note to read it" : "Nothing written yet — start one on the left"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "h-6 px-2.5 text-[11.5px] whitespace-nowrap transition-colors shrink-0",
        active
          ? "bg-foreground text-background"
          : "text-foreground-muted hover:bg-bg-muted"
      )}
    >
      {label}
    </button>
  );
}
