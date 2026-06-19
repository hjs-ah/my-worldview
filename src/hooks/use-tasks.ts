"use client";

import { useCallback, useEffect, useState } from "react";
import type { Task, TaskPriority } from "@/lib/tasks-types";
import { createTask, deleteTask, listTasks, toggleTask } from "@/lib/store/tasks-store";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(async () => {
    setTasks(await listTasks());
  }, []);

  useEffect(() => {
    let cancelled = false;
    listTasks().then((all) => {
      if (!cancelled) {
        setTasks(all);
        setLoaded(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const add = useCallback(
    async (title: string, priority: TaskPriority) => {
      await createTask(title, priority);
      await refresh();
    },
    [refresh]
  );

  const toggle = useCallback(
    async (id: string) => {
      await toggleTask(id);
      await refresh();
    },
    [refresh]
  );

  const remove = useCallback(
    async (id: string) => {
      await deleteTask(id);
      await refresh();
    },
    [refresh]
  );

  return { tasks, loaded, add, toggle, remove };
}
