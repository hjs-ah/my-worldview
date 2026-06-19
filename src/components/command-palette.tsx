"use client";

import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (query: string) => void;
}

/**
 * Centered command-palette overlay, styled after the Scratch app's
 * Cmd+K-style prompt: a single input line with a leading icon, a helper
 * row explaining what happens next, and Esc/Enter keyboard hints. Opened
 * globally via Cmd+K / Ctrl+K (wired in app-shell.tsx).
 */
export function CommandPalette({ open, onClose, onSubmit }: CommandPaletteProps) {
  if (!open) return null;
  return <CommandPaletteInner onClose={onClose} onSubmit={onSubmit} />;
}

/**
 * Mounted fresh each time the palette opens (parent renders it conditionally
 * above), so local state naturally starts empty without an effect-driven
 * reset — React's documented pattern for "clear state when this opens
 * again" is a fresh mount rather than synchronizing via useEffect.
 */
function CommandPaletteInner({
  onClose,
  onSubmit,
}: Pick<CommandPaletteProps, "onClose" | "onSubmit">) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus on mount — this is a genuine DOM-imperative side effect (no
    // setState involved), exactly what useEffect is for.
    inputRef.current?.focus();
  }, []);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "Enter" && query.trim()) {
      e.preventDefault();
      onSubmit(query.trim());
      onClose();
    }
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center pt-[15vh] px-4 bg-foreground/20"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[560px] bg-background-raised border border-border rounded-lg shadow-xl shadow-foreground/10 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 h-14 border-b border-border">
          <Search size={16} strokeWidth={1.75} className="text-foreground-faint shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search, or ask Claude…"
            className="flex-1 bg-transparent text-[15px] outline-none placeholder:text-foreground-faint"
          />
        </div>

        <div className="px-4 py-3 bg-background border-b border-border">
          <p className="text-[12px] text-foreground-muted leading-relaxed">
            <span className="font-medium text-foreground">Search your notes, tasks, and tools</span>
            {" "}— or ask Claude a question directly. Press Enter to send.
          </p>
        </div>

        <div className="flex items-center justify-between px-4 h-9 text-[11px] text-foreground-faint">
          <span className="flex items-center gap-1.5">
            <kbd className="font-mono border border-border rounded px-1.5 py-0.5 bg-background-raised">
              Esc
            </kbd>
            to close
          </span>
          <span className="flex items-center gap-1.5">
            <kbd className="font-mono border border-border rounded px-1.5 py-0.5 bg-background-raised">
              Enter
            </kbd>
            to submit
          </span>
        </div>
      </div>
    </div>
  );
}
