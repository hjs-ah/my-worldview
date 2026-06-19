"use client";

import { ExternalLink, BookMarked } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { TOOL_LINKS } from "@/lib/tools-config";
import { PUBLICATIONS } from "@/lib/publications-config";

function initials(label: string): string {
  return label
    .split(/[\s/]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function ToolsView() {
  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <PageHeader title="Tools" meta={`${TOOL_LINKS.length}`} />
      <div className="px-6 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {TOOL_LINKS.map((tool) => (
            <a
              key={tool.id}
              href={tool.href}
              target={tool.isLocalApp ? undefined : "_blank"}
              rel={tool.isLocalApp ? undefined : "noopener noreferrer"}
              title={tool.note}
              className="group flex flex-col items-center justify-center gap-2 border border-border rounded-md hover:border-border-strong hover:bg-grey-100/40 transition-colors py-5 px-3"
            >
              <div className="h-9 w-9 flex items-center justify-center border border-border-strong rounded font-mono text-[11px] tracking-tight group-hover:bg-foreground group-hover:text-background transition-colors">
                {initials(tool.label)}
              </div>
              <span className="text-[12px] text-foreground-muted group-hover:text-foreground transition-colors flex items-center gap-1">
                {tool.label}
                {!tool.isLocalApp && (
                  <ExternalLink size={10} strokeWidth={1.75} className="opacity-0 group-hover:opacity-60 transition-opacity" />
                )}
              </span>
            </a>
          ))}
        </div>

        <p className="text-[11.5px] text-foreground-faint leading-relaxed mt-6 max-w-[460px]">
          iA Writer opens the desktop or mobile app directly. Everything else
          opens in a new tab. Ask Claude in the side panel to find a link for
          any tool you want added here.
        </p>
      </div>

      <div className="px-6 py-6 border-t border-border">
        <div className="flex items-center gap-1.5 mb-3">
          <BookMarked size={12} strokeWidth={1.75} className="text-foreground-faint" />
          <h2 className="font-mono text-[10px] uppercase tracking-wider text-foreground-faint">
            Publications
          </h2>
        </div>
        {PUBLICATIONS.length === 0 ? (
          <p className="text-[12px] text-foreground-faint leading-relaxed max-w-[420px]">
            No publications added yet. Tell Claude in the side panel what to
            add — title, link, and type (book, article, paper) — and they&apos;ll
            show up here.
          </p>
        ) : (
          <div className="flex flex-col gap-2 max-w-[480px]">
            {PUBLICATIONS.map((pub) => (
              <a
                key={pub.id}
                href={pub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 border border-border rounded-md px-3 py-2 hover:bg-grey-100/40 transition-colors"
              >
                <span className="text-[12.5px]">{pub.title}</span>
                <span className="font-mono text-[10px] text-foreground-faint shrink-0">
                  {pub.year ?? pub.type}
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
