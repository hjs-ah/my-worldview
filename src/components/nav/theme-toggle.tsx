"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { value: "light", icon: Sun, label: "Light" },
  { value: "dark", icon: Moon, label: "Dark" },
  { value: "system", icon: Monitor, label: "Auto" },
] as const;

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // This is next-themes' documented mount-detection pattern: `theme` is
  // genuinely unknown until the client reads localStorage/media query, so
  // there's no way to compute it synchronously during SSR. A single boolean
  // flip on mount (not a cascading update) is the accepted escape hatch here.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    // Avoid hydration mismatch — render a stable placeholder of the same size
    return <div className={compact ? "h-7 w-[84px]" : "h-8 w-[126px]"} />;
  }

  return (
    <div
      className={cn(
        "inline-flex items-center border border-border bg-background-raised rounded overflow-hidden",
        compact ? "h-7" : "h-8"
      )}
      role="radiogroup"
      aria-label="Theme"
    >
      {OPTIONS.map(({ value, icon: Icon, label }) => {
        const active = theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => setTheme(value)}
            className={cn(
              "flex items-center justify-center transition-colors",
              compact ? "h-7 w-7" : "h-8 w-[42px]",
              active
                ? "bg-foreground text-background"
                : "text-foreground-muted hover:text-foreground hover:bg-grey-100/50"
            )}
          >
            <Icon size={compact ? 13 : 14} strokeWidth={1.75} />
          </button>
        );
      })}
    </div>
  );
}
