"use client";

import { X, Send } from "lucide-react";
import { cn } from "@/lib/utils";

export function ChatPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className={cn(
        "fixed inset-y-0 right-0 w-full sm:w-[360px] bg-background-raised border-l border-border z-30 flex flex-col transition-transform duration-200",
        open ? "translate-x-0" : "translate-x-full"
      )}
      aria-hidden={!open}
    >
      <div className="h-12 shrink-0 border-b border-border flex items-center justify-between px-4">
        <span className="font-mono text-[11px] tracking-wider text-foreground-faint uppercase">
          Ask Claude
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="text-foreground-faint hover:text-foreground transition-colors p-1"
        >
          <X size={16} strokeWidth={1.75} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
        <div className="text-[13px] text-foreground-muted leading-relaxed">
          Ask for a link to a tool, a status update on a project, or help
          organizing your tasks. This panel is available from anywhere in the
          hub.
        </div>
      </div>

      <div className="shrink-0 border-t border-border p-3">
        <div className="flex items-center gap-2 border border-border bg-background px-3 h-9">
          <input
            type="text"
            placeholder="Ask anything…"
            className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-foreground-faint"
          />
          <button
            type="button"
            aria-label="Send"
            className="text-foreground-faint hover:text-foreground transition-colors"
          >
            <Send size={14} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </div>
  );
}
