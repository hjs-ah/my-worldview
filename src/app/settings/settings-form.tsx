"use client";

import { PanelLeft, PanelTop } from "lucide-react";
import { useNavPreferences } from "@/hooks/use-nav-preferences";
import { cn } from "@/lib/utils";

export function SettingsForm() {
  const { position, setPosition, hydrated } = useNavPreferences();

  if (!hydrated) return null;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-[13px] font-medium mb-1">Navigation position</h2>
        <p className="text-[12px] text-foreground-muted mb-3 leading-relaxed">
          Choose where the section list sits. Drag items within it to reorder.
        </p>
        <div className="inline-flex border border-border rounded overflow-hidden" role="radiogroup" aria-label="Navigation position">
          <button
            type="button"
            role="radio"
            aria-checked={position === "left"}
            onClick={() => setPosition("left")}
            className={cn(
              "flex items-center gap-2 h-8 px-3 text-[12px] transition-colors",
              position === "left"
                ? "bg-foreground text-background"
                : "text-foreground-muted hover:text-foreground hover:bg-grey-100/60"
            )}
          >
            <PanelLeft size={14} strokeWidth={1.75} />
            Left
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={position === "top"}
            onClick={() => setPosition("top")}
            className={cn(
              "flex items-center gap-2 h-8 px-3 text-[12px] transition-colors border-l border-border",
              position === "top"
                ? "bg-foreground text-background"
                : "text-foreground-muted hover:text-foreground hover:bg-grey-100/60"
            )}
          >
            <PanelTop size={14} strokeWidth={1.75} />
            Top
          </button>
        </div>
      </div>
    </div>
  );
}
