"use client";

import { useState } from "react";
import { ExternalLink, Settings2 } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import { CalendarDays } from "lucide-react";
import { buildEmbedUrl, getStoredCalendarId, setStoredCalendarId } from "@/lib/calendar-config";

export function CalendarView() {
  // Lazy initializer reads localStorage synchronously on first client
  // render — same pattern used in use-nav-preferences, avoids an effect.
  const [calendarId, setCalendarId] = useState<string>(() => getStoredCalendarId());
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(calendarId);

  function handleSave() {
    setStoredCalendarId(draft.trim());
    setCalendarId(draft.trim());
    setEditing(false);
  }

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Calendar"
        action={
          <div className="flex items-center gap-2">
            <a
              href="https://calendar.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 h-7 px-3 text-[12px] border border-border-strong rounded hover:bg-grey-100/60 transition-colors"
            >
              <ExternalLink size={12} strokeWidth={1.75} />
              Open Google Calendar
            </a>
            <button
              type="button"
              onClick={() => setEditing((v) => !v)}
              aria-label="Calendar settings"
              className="h-7 w-7 flex items-center justify-center border border-border-strong rounded hover:bg-grey-100/60 transition-colors"
            >
              <Settings2 size={13} strokeWidth={1.75} />
            </button>
          </div>
        }
      />

      {editing && (
        <div className="border-b border-border px-6 py-4 bg-background-raised flex flex-col gap-2">
          <label className="text-[12px] text-foreground-muted">
            Google Calendar ID (find under Calendar settings → Integrate calendar)
          </label>
          <div className="flex gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="you@gmail.com or long calendar ID"
              className="flex-1 bg-background border border-border rounded text-[12px] h-8 px-2 outline-none"
            />
            <button
              type="button"
              onClick={handleSave}
              className="h-8 px-3 text-[12px] bg-foreground text-background hover:opacity-85 transition-opacity"
            >
              Save
            </button>
          </div>
        </div>
      )}

      {calendarId ? (
        <iframe
          src={buildEmbedUrl(calendarId)}
          title="Google Calendar"
          className="flex-1 w-full border-0"
        />
      ) : (
        <EmptyState
          icon={CalendarDays}
          title="Connect your calendar"
          description="Add your Google Calendar ID above to embed it here, or just use the link to open Google Calendar directly — no need to break your flow."
        />
      )}
    </div>
  );
}
