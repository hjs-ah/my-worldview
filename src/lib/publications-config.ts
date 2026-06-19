export interface Publication {
  id: string;
  title: string;
  type: "book" | "article" | "paper";
  url?: string;
  year?: string;
}

// Manually maintained for now — edit here or ask Claude to add an entry.
// Once the portfolio site's Notion CMS publications data is wired up, this
// can pull from there instead of being hand-maintained in two places.
export const PUBLICATIONS: Publication[] = [];
