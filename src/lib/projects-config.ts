import type { DomainId } from "@/lib/domains";

export interface ProjectLink {
  id: string;
  name: string;
  domain: DomainId;
  /** Where to deep-link for editing this project's content */
  notionUrl?: string;
  /** Live deployed app, if any */
  liveUrl?: string;
  /** GitHub repo, if any */
  repoUrl?: string;
  description?: string;
}

// Seeded from what's already in the Notion workspace + conversation history.
// This is a starting registry, not a complete one — add more from the
// Projects page as you go, or ask Claude to help locate a missing link.
export const PROJECT_LINKS: ProjectLink[] = [
  {
    id: "portfolio",
    name: "Portfolio / Resume Site",
    domain: "tech",
    notionUrl: "https://app.notion.com/p/35ffffd7c625807c8ec5dc64077a54bb",
    repoUrl: "https://github.com/hjs-ah/AH-Resume-1.0",
    description: "Vercel SPA, Notion CMS backend, publications + case study cards.",
  },
  {
    id: "impact-narratives",
    name: "Impact Narratives",
    domain: "professional",
    notionUrl: "https://app.notion.com/p/3192cbd7dd0c4ce2a82217f51dab4c2c",
    description: "GTM case studies — AWS onboarding, Startup Migration, Miller Heiman, VOW LMS.",
  },
  {
    id: "vantage-labs",
    name: "Vantage Labs",
    domain: "tech",
    notionUrl: "https://app.notion.com/p/37ffffd7c625804d9164ecb895b6573b",
  },
  {
    id: "dissertation-dashboard",
    name: "Dissertation Dashboard",
    domain: "doctoral",
    description: "Command center for dissertation progress, SIAD framework, grant pipeline.",
  },
  {
    id: "giving-statement-portal",
    name: "VOW Giving Statement Portal",
    domain: "ministry",
    description: "Static Vercel app, PDF generation via jsPDF.",
  },
];
