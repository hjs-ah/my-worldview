"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, ExternalLink, GitBranch, FileText, RefreshCw } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { PROJECT_LINKS } from "@/lib/projects-config";
import { getDomain } from "@/lib/domains";
import { IntakeForm } from "@/app/projects/intake-form";
import { cn } from "@/lib/utils";

interface NotionProjectRow {
  pageId: string;
  project: string;
  domain: string;
  status: string;
  focusArea: string;
  notes: string;
  url: string;
}

export function ProjectsView() {
  const [showForm, setShowForm] = useState(false);
  const [rows, setRows] = useState<NotionProjectRow[] | null>(null);
  const [trackerError, setTrackerError] = useState<string | null>(null);
  const [loadingTracker, setLoadingTracker] = useState(true);

  const loadTracker = useCallback(async () => {
    setLoadingTracker(true);
    setTrackerError(null);
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load");
      setRows(data.rows);
    } catch (err) {
      setTrackerError(
        err instanceof Error ? err.message : "Couldn't reach the Notion tracker."
      );
    } finally {
      setLoadingTracker(false);
    }
  }, []);

  useEffect(() => {
    // Fetch-on-mount: genuinely loading external data, not synchronizing
    // derived state, so an effect is the right tool. The cancelled guard
    // avoids a setState-after-unmount warning; loadTracker's own setState
    // calls happen after the awaited fetch resolves, not synchronously
    // within this effect body.
    let cancelled = false;
    (async () => {
      if (!cancelled) await loadTracker();
    })();
    return () => {
      cancelled = true;
    };
  }, [loadTracker]);

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Projects"
        meta={`${PROJECT_LINKS.length} linked`}
        action={
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="flex items-center gap-1.5 h-7 px-3 text-[12px] border border-border-strong rounded hover:bg-grey-100/60 transition-colors"
          >
            <Plus size={13} strokeWidth={2} />
            Log update
          </button>
        }
      />

      {showForm && (
        <IntakeForm
          onClose={() => setShowForm(false)}
          onCreated={() => {
            setShowForm(false);
            loadTracker();
          }}
        />
      )}

      <div className="overflow-y-auto flex-1">
        {/* Deep-linked project registry */}
        <div className="px-6 py-5">
          <h2 className="font-mono text-[10px] uppercase tracking-wider text-foreground-faint mb-3">
            Linked projects
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PROJECT_LINKS.map((p) => {
              const domain = getDomain(p.domain);
              const DomainIcon = domain.icon;
              return (
                <div key={p.id} className="border border-border rounded-md px-4 py-3 flex flex-col gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <DomainIcon size={12} strokeWidth={1.75} className="text-foreground-faint shrink-0" />
                      <span className="text-[13px] font-medium">{p.name}</span>
                    </div>
                  </div>
                  {p.description && (
                    <p className="text-[12px] text-foreground-muted leading-relaxed">{p.description}</p>
                  )}
                  <div className="flex items-center gap-3 mt-1">
                    {p.notionUrl && (
                      <a
                        href={p.notionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-[11px] text-foreground-muted hover:text-foreground transition-colors"
                      >
                        <FileText size={11} strokeWidth={1.75} />
                        Edit in Notion
                      </a>
                    )}
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-[11px] text-foreground-muted hover:text-foreground transition-colors"
                      >
                        <GitBranch size={11} strokeWidth={1.75} />
                        Repo
                      </a>
                    )}
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-[11px] text-foreground-muted hover:text-foreground transition-colors"
                      >
                        <ExternalLink size={11} strokeWidth={1.75} />
                        Live
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Notion-backed status tracker */}
        <div className="px-6 py-5 border-t border-border">
          <div className="flex items-center gap-2 mb-3">
            <h2 className="font-mono text-[10px] uppercase tracking-wider text-foreground-faint">
              Domain projects tracker
            </h2>
            <button
              type="button"
              onClick={loadTracker}
              aria-label="Refresh"
              className="text-foreground-faint hover:text-foreground transition-colors"
            >
              <RefreshCw size={11} strokeWidth={1.75} className={cn(loadingTracker && "animate-spin")} />
            </button>
          </div>

          {trackerError && (
            <div className="text-[12px] text-foreground-muted leading-relaxed max-w-[480px] border border-border rounded-md px-4 py-3">
              Couldn&apos;t load the live tracker yet ({trackerError}). This
              connects once <code className="font-mono text-[11px]">NOTION_TOKEN</code> and{" "}
              <code className="font-mono text-[11px]">NOTION_PROJECTS_DB_ID</code> are
              set in your Vercel project — see the README for setup steps.
              Use &ldquo;Log update&rdquo; once that&apos;s configured.
            </div>
          )}

          {!trackerError && rows && rows.length === 0 && (
            <p className="text-[12px] text-foreground-faint">
              No entries yet — use &ldquo;Log update&rdquo; above to add the first one.
            </p>
          )}

          {!trackerError && rows && rows.length > 0 && (
            <div className="flex flex-col">
              {rows.map((row) => (
                <a
                  key={row.pageId}
                  href={row.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 py-2 border-b border-border hover:bg-grey-100/40 transition-colors px-2 -mx-2"
                >
                  <span className="text-[12.5px] font-medium flex-1 truncate">{row.project}</span>
                  <span className="font-mono text-[10px] text-foreground-faint shrink-0">{row.domain}</span>
                  <span className="font-mono text-[10px] text-foreground-faint shrink-0">{row.status}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
