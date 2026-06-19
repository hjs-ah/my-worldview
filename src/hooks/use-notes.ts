"use client";

import { useCallback, useEffect, useState } from "react";
import type { Note } from "@/lib/notes-types";
import { createNote, deleteNote, listNotes, updateNote } from "@/lib/store/notes-store";
import type { DomainId } from "@/lib/domains";

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(async () => {
    const all = await listNotes();
    setNotes(all);
  }, []);

  // Initial load is a genuine async fetch (will be a real network call once
  // Supabase-backed), so this one effect+setState is the correct pattern —
  // it's loading external data on mount, not synchronizing derived state.
  useEffect(() => {
    let cancelled = false;
    listNotes().then((all) => {
      if (!cancelled) {
        setNotes(all);
        setLoaded(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const add = useCallback(
    async (input: { title: string; body: string; domain: DomainId; tags: string[]; fromVoice?: boolean }) => {
      const note = await createNote(input);
      await refresh();
      return note;
    },
    [refresh]
  );

  const edit = useCallback(
    async (id: string, patch: Partial<Omit<Note, "id" | "createdAt">>) => {
      const note = await updateNote(id, patch);
      await refresh();
      return note;
    },
    [refresh]
  );

  const remove = useCallback(
    async (id: string) => {
      await deleteNote(id);
      await refresh();
    },
    [refresh]
  );

  return { notes, loaded, add, edit, remove, refresh };
}
