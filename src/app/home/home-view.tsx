"use client";

import Link from "next/link";
import { useNotes } from "@/hooks/use-notes";
import { QuickComposer } from "@/app/home/quick-composer";
import { QuickTask } from "@/app/home/quick-task";
import { LaunchGrid, DomainSummary } from "@/app/home/launch-grid";
import { getDomain } from "@/lib/domains";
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

export function HomeView() {
  const { notes, loaded, add } = useNotes();
  const recent = notes.slice(0, 5);

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="border-b border-border px-4 sm:px-6 py-3.5 sm:py-4">
        <h1 className="text-[15px] font-semibold tracking-tight">My Worldview</h1>
      </div>

      <div className="flex-1 px-4 sm:px-6 py-5 max-w-[760px] w-full mx-auto flex flex-col gap-5">
        <QuickComposer onSave={add} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <QuickTask />
          <LaunchGrid />
        </div>

        <DomainSummary />

        <div>
          <div className="flex items-center justify-between mb-2 px-0.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-foreground-faint">
              Recent notes
            </span>
            <Link href="/notes" className="text-[11px] text-foreground-muted hover:text-foreground transition-colors">
              View all
            </Link>
          </div>

          {loaded && recent.length === 0 && (
            <div className="border border-border rounded-md px-4 py-8 flex flex-col items-center gap-3 text-center">
              <EmptyNotebookIllustration className="w-20 h-auto text-foreground-faint" />
              <p className="text-[12px] text-foreground-faint">
                Nothing yet — start typing above, or tap the mic.
              </p>
            </div>
          )}

          {recent.length > 0 && (
            <div className="border border-border rounded-md overflow-hidden">
              {recent.map((note, i) => {
                const domain = getDomain(note.domain);
                return (
                  <Link
                    key={note.id}
                    href="/notes"
                    className={`flex items-center gap-3 px-4 py-2.5 hover:bg-grey-100/40 transition-colors ${
                      i !== recent.length - 1 ? "border-b border-border" : ""
                    }`}
                  >
                    <span className="text-[12.5px] font-medium truncate flex-1">{note.title}</span>
                    <span className="font-mono text-[10px] text-foreground-faint shrink-0">
                      {domain.label}
                    </span>
                    <span className="font-mono text-[10px] text-foreground-faint shrink-0">
                      {formatRelative(note.updatedAt)}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
