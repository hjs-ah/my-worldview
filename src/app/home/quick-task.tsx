"use client";

import { useState } from "react";
import { Plus, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTasks } from "@/hooks/use-tasks";
import type { TaskPriority } from "@/lib/tasks-types";

const PRIORITIES: { value: TaskPriority; label: string }[] = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

export function QuickTask() {
  const { tasks, loaded, add, toggle } = useTasks();
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");

  const openTasks = tasks.filter((t) => !t.completed).slice(0, 4);

  async function handleAdd() {
    if (!title.trim()) return;
    await add(title.trim(), priority);
    setTitle("");
  }

  return (
    <div className="border border-border-strong bg-background-raised rounded-md overflow-hidden">
      <div className="px-4 pt-3 pb-2 border-b border-border flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-foreground-faint">
          Tasks
        </span>
        <span className="font-mono text-[10px] text-foreground-faint">
          {tasks.filter((t) => !t.completed).length} open
        </span>
      </div>

      <div className="px-4 py-3 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="Add a task…"
            className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-foreground-faint border-b border-border pb-1.5"
          />
        </div>
        <div className="flex items-center gap-1.5">
          {PRIORITIES.map((p) => (
            <button
              key={p.value}
              type="button"
              onClick={() => setPriority(p.value)}
              className={cn(
                "h-6 px-2 text-[10.5px] border transition-colors",
                priority === p.value
                  ? "bg-foreground text-background border-foreground"
                  : "border-border text-foreground-muted hover:bg-grey-100/50"
              )}
            >
              {p.label}
            </button>
          ))}
          <button
            type="button"
            onClick={handleAdd}
            disabled={!title.trim()}
            className="ml-auto h-6 w-6 flex items-center justify-center border border-border-strong text-foreground-muted hover:text-foreground transition-colors disabled:opacity-30"
            aria-label="Add task"
          >
            <Plus size={12} strokeWidth={2} />
          </button>
        </div>
      </div>

      {loaded && openTasks.length > 0 && (
        <div className="border-t border-border">
          {openTasks.map((task) => (
            <button
              key={task.id}
              type="button"
              onClick={() => toggle(task.id)}
              className="w-full flex items-center gap-2.5 px-4 py-2 text-left hover:bg-grey-100/40 transition-colors"
            >
              <span className="h-3.5 w-3.5 border border-border-strong flex items-center justify-center shrink-0">
                <Check size={9} strokeWidth={2.5} className="opacity-0" />
              </span>
              <span className="text-[12.5px] truncate flex-1">{task.title}</span>
              <span
                className={cn(
                  "font-mono text-[9px] uppercase tracking-wider shrink-0",
                  task.priority === "high" && "text-foreground",
                  task.priority === "medium" && "text-foreground-muted",
                  task.priority === "low" && "text-foreground-faint"
                )}
              >
                {task.priority}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
