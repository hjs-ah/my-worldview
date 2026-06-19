"use client";

import type { Note } from "@/lib/notes-types";

const STORAGE_KEY = "hub:notes";

/**
 * Local-first notes store. This is the Phase 2 implementation, backed by
 * localStorage so notes work immediately, offline, on any device — but it
 * does NOT sync across devices yet. That requires the Supabase backend
 * (Phase 3+): same function signatures below, swapped for API calls, plus
 * a merge strategy for conflicting offline edits. Every function here is
 * already async to make that swap a drop-in replacement rather than a
 * rewrite of every component that calls it.
 */

function readAll(): Note[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Note[];
  } catch {
    return [];
  }
}

function writeAll(notes: Note[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch {
    /* ignore — storage unavailable or full */
  }
}

export async function listNotes(): Promise<Note[]> {
  return readAll().sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export async function getNote(id: string): Promise<Note | undefined> {
  return readAll().find((n) => n.id === id);
}

export async function createNote(input: Omit<Note, "id" | "createdAt" | "updatedAt">): Promise<Note> {
  const now = new Date().toISOString();
  const note: Note = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  };
  const all = readAll();
  writeAll([note, ...all]);
  return note;
}

export async function updateNote(id: string, patch: Partial<Omit<Note, "id" | "createdAt">>): Promise<Note | undefined> {
  const all = readAll();
  const idx = all.findIndex((n) => n.id === id);
  if (idx === -1) return undefined;
  const updated: Note = { ...all[idx], ...patch, updatedAt: new Date().toISOString() };
  all[idx] = updated;
  writeAll(all);
  return updated;
}

export async function deleteNote(id: string): Promise<void> {
  const all = readAll().filter((n) => n.id !== id);
  writeAll(all);
}
