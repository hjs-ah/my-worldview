"use client";

import type { Task, TaskPriority } from "@/lib/tasks-types";

const STORAGE_KEY = "hub:tasks";

// Same local-first pattern as notes-store.ts — see that file's header
// comment for the reasoning. This is the seed for the full Tasks feature
// (Phase 3): priority sorting, Haiku-based organizing, etc. land there.

function readAll(): Task[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Task[];
  } catch {
    return [];
  }
}

function writeAll(tasks: Task[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    /* ignore */
  }
}

export async function listTasks(): Promise<Task[]> {
  return readAll().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function createTask(title: string, priority: TaskPriority): Promise<Task> {
  const task: Task = {
    id: crypto.randomUUID(),
    title,
    priority,
    completed: false,
    createdAt: new Date().toISOString(),
  };
  writeAll([task, ...readAll()]);
  return task;
}

export async function toggleTask(id: string): Promise<void> {
  const all = readAll();
  const idx = all.findIndex((t) => t.id === id);
  if (idx === -1) return;
  const completed = !all[idx].completed;
  all[idx] = { ...all[idx], completed, completedAt: completed ? new Date().toISOString() : undefined };
  writeAll(all);
}

export async function deleteTask(id: string): Promise<void> {
  writeAll(readAll().filter((t) => t.id !== id));
}
