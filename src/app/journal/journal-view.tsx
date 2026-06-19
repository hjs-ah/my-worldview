"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import { NotebookPen } from "lucide-react";
import { useNotes } from "@/hooks/use-notes";
import { NoteComposer } from "@/app/notes/note-composer";
import { JOURNAL_TAG } from "@/lib/notes-types";

export function JournalView() {
  const { notes, loaded, add } = useNotes();
  const [composing, setComposing] = useState(false);

  const entries = notes.filter((n) => n.tags.includes(JOURNAL_TAG));

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Journal"
        meta={`${entries.length} entries`}
        action={
          <button
            type="button"
            onClick={() => setComposing(true)}
            className="flex items-center gap-1.5 h-7 px-3 text-[12px] border border-border-strong rounded hover:bg-grey-100/60 transition-colors"
          >
            <Plus size={13} strokeWidth={2} />
            New entry
          </button>
        }
      />

      {composing && (
        <NoteComposer
          defaultDomain="general"
          onCancel={() => setComposing(false)}
          onSave={async (input) => {
            await add({ ...input, tags: [...new Set([...input.tags, JOURNAL_TAG])] });
            setComposing(false);
          }}
        />
      )}

      {loaded && entries.length === 0 && !composing && (
        <EmptyState
          icon={NotebookPen}
          title="Your journal lives here"
          description={`Journal entries are notes tagged “${JOURNAL_TAG}” — start a new entry above, or tag any note with #${JOURNAL_TAG} from Notes.`}
        />
      )}

      {entries.length > 0 && (
        <div className="flex-1 overflow-y-auto px-8 py-6 max-w-[640px] flex flex-col gap-8">
          {entries.map((entry) => (
            <div key={entry.id}>
              <div className="flex items-baseline gap-2 mb-1.5">
                <h2 className="text-[14px] font-semibold">{entry.title}</h2>
                <span className="font-mono text-[10px] text-foreground-faint">
                  {new Date(entry.createdAt).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <p className="text-[14px] font-[family-name:var(--font-body)] leading-relaxed whitespace-pre-wrap text-foreground-muted">
                {entry.body}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
