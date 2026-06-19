/**
 * Thin server-side client for the Notion REST API. Used to read and write
 * the user's existing "Domain Projects Tracker" database — the hub never
 * stores project data itself, Notion stays the single source of truth.
 *
 * Requires two environment variables, set in Vercel project settings:
 *   NOTION_TOKEN        — internal integration token from notion.so/my-integrations
 *   NOTION_PROJECTS_DB_ID — the data source ID for "Domain Projects Tracker"
 *                            (the part after "collection://" in its URL)
 *
 * IMPORTANT: the integration must be explicitly shared with that database
 * in Notion (••• menu → Connections → your integration name) or every call
 * below will 404 even with a valid token.
 */

const NOTION_VERSION = "2025-09-03";
const NOTION_API_BASE = "https://api.notion.com/v1";

function getEnv() {
  const token = process.env.NOTION_TOKEN;
  const databaseId = process.env.NOTION_PROJECTS_DB_ID;
  if (!token || !databaseId) {
    throw new Error(
      "Missing NOTION_TOKEN or NOTION_PROJECTS_DB_ID environment variables."
    );
  }
  return { token, databaseId };
}

function headers(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    "Notion-Version": NOTION_VERSION,
    "Content-Type": "application/json",
  };
}

export interface NotionProjectRow {
  pageId: string;
  project: string;
  domain: string;
  status: string;
  focusArea: string;
  notes: string;
  url: string;
}

function parseTitle(prop: unknown): string {
  const p = prop as { title?: { plain_text?: string }[] } | undefined;
  return p?.title?.map((t) => t.plain_text ?? "").join("") ?? "";
}

function parseSelect(prop: unknown): string {
  const p = prop as { select?: { name?: string } } | undefined;
  return p?.select?.name ?? "";
}

function parseRichText(prop: unknown): string {
  const p = prop as { rich_text?: { plain_text?: string }[] } | undefined;
  return p?.rich_text?.map((t) => t.plain_text ?? "").join("") ?? "";
}

export async function listProjectRows(): Promise<NotionProjectRow[]> {
  const { token, databaseId } = getEnv();
  const res = await fetch(`${NOTION_API_BASE}/data_sources/${databaseId}/query`, {
    method: "POST",
    headers: headers(token),
    body: JSON.stringify({ page_size: 100 }),
    cache: "no-store",
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Notion query failed (${res.status}): ${text}`);
  }
  const data = await res.json();
  const results = (data.results ?? []) as Array<{
    id: string;
    url: string;
    properties: Record<string, unknown>;
  }>;
  return results.map((page) => ({
    pageId: page.id,
    url: page.url,
    project: parseTitle(page.properties["Project"]),
    domain: parseSelect(page.properties["Domain"]),
    status: parseSelect(page.properties["Status"]),
    focusArea: parseRichText(page.properties["Focus Area"]),
    notes: parseRichText(page.properties["Notes"]),
  }));
}

export async function createProjectRow(input: {
  project: string;
  domain: string;
  status: string;
  focusArea: string;
  notes: string;
}): Promise<{ id: string; url: string }> {
  const { token, databaseId } = getEnv();
  const res = await fetch(`${NOTION_API_BASE}/pages`, {
    method: "POST",
    headers: headers(token),
    body: JSON.stringify({
      parent: { data_source_id: databaseId },
      properties: {
        Project: { title: [{ text: { content: input.project } }] },
        Domain: input.domain ? { select: { name: input.domain } } : undefined,
        Status: input.status ? { select: { name: input.status } } : undefined,
        "Focus Area": { rich_text: [{ text: { content: input.focusArea } }] },
        Notes: { rich_text: [{ text: { content: input.notes } }] },
      },
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Notion create failed (${res.status}): ${text}`);
  }
  const data = await res.json();
  return { id: data.id, url: data.url };
}
