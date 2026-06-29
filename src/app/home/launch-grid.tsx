"use client";

import Link from "next/link";
import { DOMAINS } from "@/lib/domains";
import { CheckSquare, CalendarDays, BookOpen, Wrench, FolderGit2 } from "lucide-react";

const QUICK_LAUNCH = [
  { id: "tasks", label: "Tasks", href: "/tasks", icon: CheckSquare },
  { id: "calendar", label: "Calendar", href: "/calendar", icon: CalendarDays },
  { id: "theology", label: "Theology", href: "/theology", icon: BookOpen },
  { id: "projects", label: "Projects", href: "/projects", icon: FolderGit2 },
  { id: "tools", label: "Tools", href: "/tools", icon: Wrench },
];

export function LaunchGrid() {
  return (
    <div className="border border-divider bg-background-editor rounded-md overflow-hidden">
      <div className="px-4 pt-3 pb-2 border-b border-border">
        <span className="font-mono text-[10px] uppercase tracking-wider text-foreground-faint">
          Launch
        </span>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-5">
        {QUICK_LAUNCH.map((item, i) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              href={item.href}
              className="flex flex-col items-center justify-center gap-1.5 py-4 border-border hover:bg-bg-muted transition-colors"
              style={{
                borderRightWidth: (i + 1) % 3 === 0 ? 0 : 1,
                borderTopWidth: i >= 3 ? 1 : 0,
              }}
            >
              <Icon size={16} strokeWidth={1.75} className="text-foreground-muted" />
              <span className="text-[11px] text-foreground-muted">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function DomainSummary() {
  return (
    <div className="grid grid-cols-2 gap-2">
      {DOMAINS.filter((d) => d.id !== "general").map((d) => {
        const Icon = d.icon;
        return (
          <Link
            key={d.id}
            href={`/notes?domain=${d.id}`}
            className="flex items-center gap-2 border border-divider rounded-md px-3 py-2.5 bg-background-editor hover:bg-bg-muted transition-colors"
          >
            <Icon size={13} strokeWidth={1.75} className="text-foreground-faint shrink-0" />
            <span className="text-[12px] text-foreground-muted truncate">{d.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
