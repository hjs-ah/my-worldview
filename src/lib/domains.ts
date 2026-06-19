import {
  Church,
  GraduationCap,
  Briefcase,
  Code2,
  CircleDashed,
  type LucideIcon,
} from "lucide-react";

export type DomainId =
  | "ministry"
  | "doctoral"
  | "professional"
  | "tech"
  | "general";

export interface Domain {
  id: DomainId;
  label: string;
  /** Matches the option label used in the Notion "Domain Projects Tracker" select field */
  notionOption: string;
  icon: LucideIcon;
}

// Mirrors the four domains already defined in the user's Notion Command
// Center ("Domains of Impact"), plus a General catch-all for notes that
// don't fit any of the four. Keeping this list identical to Notion's select
// options means Notes and Projects share one mental model instead of two.
export const DOMAINS: Domain[] = [
  { id: "ministry", label: "Ministry", notionOption: "⛪ Ministry", icon: Church },
  { id: "doctoral", label: "Doctoral Studies", notionOption: "🎓 Doctoral", icon: GraduationCap },
  { id: "professional", label: "Professional", notionOption: "📊 Professional", icon: Briefcase },
  { id: "tech", label: "Tech / Vibe", notionOption: "💻 Tech / Vibe", icon: Code2 },
  { id: "general", label: "General", notionOption: "", icon: CircleDashed },
];

export function getDomain(id: DomainId): Domain {
  return DOMAINS.find((d) => d.id === id) ?? DOMAINS[DOMAINS.length - 1];
}
