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
  const [activeDomain, setActiveDomain] = useState<DomainId | "all">(() =>
    isDomainId(domainParam) ? domainParam : "all"
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const grouped = useMemo(() => {
    const filtered =
      activeDomain === "all"
        ? notes
        : notes.filter((n) => n.domain === activeDomain);
    const map = new Map<DomainId, Note[]>();
    for (const domain of DOMAINS) map.set(domain.id, []);
    for (const note of filtered) map.get(note.domain)?.push(note);
    return map;
  }, [notes, activeDomain]);

  const selected = notes.find((n) => n.id === selectedId) ?? null;
  const showingDetailOnMobile = selected !== null;

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Page header only on desktop — on mobile the back-button serves as nav */}
      <div className="hidden sm:block">
        <PageHeader
          title="Notes"
          meta={`${notes.length}`}
          action={
            <button
              type="button"
              onClick={() => setComposing(true)}
              className="flex items-center gap-1.5 h-7 px-3 text-[12px] border border-border rounded hover:bg-bg-muted transition-colors"
            >
              <Plus size={13} strokeWidth={2} />
              New note
            </button>
          }
        />
      </div>

      {/* Mobile header */}
      <div className="sm:hidden flex items-center justify-between px-4 h-12 border-b border-border bg-background shrink-0">
        {showingDetailOnMobile ? (
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="flex items-center gap-1 text-[13px] text-foreground-muted"
          >
            <ChevronLeft size={16} strokeWidth={2} />
            Notes
          </button>
        ) : (
          <span className="text-[14px] font-semibold">Notes</span>
        )}
        {!showingDetailOnMobile && (
          <button
            type="button"
            onClick={() => setComposing(true)}
            className="text-foreground-muted hover:text-foreground transition-colors p-1"
            aria-label="New note"
          >
            <Plus size={18} strokeWidth={2} />
          </button>
        )}
      </div>

      {/* Domain filter row */}
      <div
        className={cn(
          "flex items-center gap-0.5 px-3 py-1.5 border-b border-border bg-background overflow-x-auto shrink-0",
          showingDetailOnMobile && "hidden sm:flex"
        )}
      >
        <FilterChip
          label="All"
          active={activeDomain === "all"}
          onClick={() => setActiveDomain("all")}
        />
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
        {/* ── Note list pane ── Bear-style: off-white bg, no row borders,
            generous touch targets, selected row = filled background */}
        <div
          className={cn(
            "w-full sm:w-[272px] shrink-0 overflow-y-auto bg-background",
            "sm:border-r border-divider",
            showingDetailOnMobile && "hidden sm:block"
          )}
        >
          {!loaded && (
            <div className="px-4 pt-8 text-[12px] text-foreground-faint">
              Loading…
            </div>
          )}

          {loaded && notes.length === 0 && !composing && (
            <div className="flex flex-col items-center gap-4 px-6 py-16 text-center">
              <EmptyNotebookIllustration className="w-24 h-auto text-foreground-faint" />
              <p className="text-[13px] text-foreground-faint leading-relaxed">
                No notes yet — tap{" "}
                <Plus
                  size={12}
                  strokeWidth={2}
                  className="inline mb-0.5"
                />{" "}
                above or use voice capture.
              </p>
            </div>
          )}

          {DOMAINS.map((domain) => {
            const domainNotes = grouped.get(domain.id) ?? [];
            if (domainNotes.length === 0) return null;
            const Icon = domain.icon;
            return (
              <div key={domain.id}>
                {/* Domain section label */}
                <div className="flex items-center gap-1.5 px-4 pt-5 pb-1 sticky top-0 bg-background">
                  <Icon
                    size={10}
                    strokeWidth={2}
                    className="text-foreground-faint"
                  />
                  <span className="font-mono text-[9.5px] uppercase tracking-widest text-foreground-faint">
                    {domain.label}
                  </span>
                </div>

                {/* Note rows — no borders, pure spacing + background */}
                <div className="px-1.5 pb-1">
                  {domainNotes.map((note) => (
                    <button
                      key={note.id}
                      type="button"
                      onClick={() => setSelectedId(note.id)}
                      className={cn(
                        "w-full text-left px-3 py-3 rounded-md transition-colors",
                        selectedId === note.id
                          ? "bg-bg-selected"
                          : "hover:bg-bg-muted"
                      )}
                    >
                      <div className="text-[13px] font-semibold leading-snug truncate text-foreground">
                        {note.title}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[11px] text-foreground-faint">
                          {formatRelative(note.updatedAt)}
                        </span>
                        {note.tags.slice(0, 2).map((t) => (
                          <span
                            key={t}
                            className="text-[11px] text-foreground-faint"
                          >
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

        {/* ── Editor / reading pane ── Bear-style: pure white surface,
            large note title (~28px), comfortable body (1.8 lh, ~15px),
            generous horizontal padding, no card box around content */}
        <div
          className={cn(
            "flex-1 min-w-0 bg-background-editor overflow-y-auto",
            !showingDetailOnMobile && "hidden sm:block"
          )}
        >
          {selected ? (
            <div className="px-8 sm:px-12 py-10 max-w-[680px] mx-auto">
              {/* Note title — Bear's signature large headline */}
              <h2 className="text-[28px] font-semibold leading-tight tracking-tight text-foreground mb-3">
                {selected.title}
              </h2>

              {/* Meta row */}
              <div className="flex items-center gap-3 mb-8 flex-wrap">
                <span className="text-[12px] text-foreground-faint">
                  {new Date(selected.createdAt).toLocaleDateString(undefined, {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                {selected.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[12px] text-foreground-faint"
                  >
                    #{t}
                  </span>
                ))}
                <button
                  type="button"
                  onClick={async () => {
                    await remove(selected.id);
                    setSelectedId(null);
                  }}
                  aria-label="Delete note"
                  className="ml-auto text-foreground-faint hover:text-foreground transition-colors"
                >
                  <Trash2 size={14} strokeWidth={1.75} />
                </button>
              </div>

              {/* Body — Bear uses generous line-height and comfortable measure */}
              <p
                className="text-[15px] leading-[1.8] whitespace-pre-wrap text-foreground"
                style={{ fontFamily: "var(--font-body, var(--font-sans))" }}
              >
                {selected.body}
              </p>
            </div>
          ) : (
            <div className="hidden sm:flex flex-col items-center justify-center h-full gap-4 px-6 text-center">
              <EmptyNotebookIllustration className="w-28 h-auto text-foreground-faint" />
              <p className="text-[13px] text-foreground-faint leading-relaxed max-w-[240px]">
                {notes.length > 0
                  ? "Select a note to read it"
                  : "Nothing yet — add your first note on the left"}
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
        "h-6 px-2.5 text-[11px] whitespace-nowrap rounded transition-colors shrink-0",
        active
          ? "bg-foreground text-background-editor"
          : "text-foreground-muted hover:bg-bg-muted"
      )}
    >
      {label}
    </button>
  );
}
