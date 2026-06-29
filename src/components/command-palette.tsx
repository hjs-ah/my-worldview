"use client";

import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (query: string) => void;
}

/**
 * Centered command-palette overlay. Chrome values (centering, rounded-xl,
 * shadow-2xl, max-w-2xl, the slide-down entrance) are ported directly from
 * erictli/scratch's actual CommandPalette.tsx — read from source, not
 * approximated from screenshots. The helper-text row is this app's own
 * addition (Scratch has no AI-chat handoff concept to explain).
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
      className="fixed inset-0 z-[70] flex items-center justify-center py-11 px-4 bg-foreground/20"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-background-editor rounded-xl shadow-2xl overflow-hidden border border-border animate-slide-down flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-border flex-none">
          <div className="flex items-center gap-3 px-4.5">
            <Search size={16} strokeWidth={1.75} className="text-foreground-faint shrink-0" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search, or ask Claude…"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              className="flex-1 py-3.5 text-[17px] bg-transparent outline-none placeholder:text-foreground-faint/60"
            />
          </div>
        </div>

        <div className="px-4.5 py-3">
          <p className="text-[12px] text-foreground-muted leading-relaxed">
            <span className="font-medium text-foreground">Search your notes, tasks, and tools</span>
            {" "}— or ask Claude a question directly. Press Enter to send.
          </p>
        </div>
      </div>
    </div>
  );
}
