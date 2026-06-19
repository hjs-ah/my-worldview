export interface ToolLink {
  id: string;
  label: string;
  href: string;
  /** Short note shown on hover/below the icon */
  note?: string;
  /** True if this is a custom-protocol link to a local app rather than a website */
  isLocalApp?: boolean;
}

// Seeded with the tools already named in conversation. Editable later from
// the Tools page itself; for now this is the single source of truth.
export const TOOL_LINKS: ToolLink[] = [
  { id: "notion", label: "Notion", href: "https://notion.so" },
  { id: "claude", label: "Claude", href: "https://claude.ai" },
  { id: "supabase", label: "Supabase", href: "https://supabase.com/dashboard" },
  { id: "vercel", label: "Vercel", href: "https://vercel.com/dashboard" },
  { id: "resend", label: "Resend", href: "https://resend.com/overview" },
  { id: "consensus", label: "Consensus", href: "https://consensus.app" },
  {
    id: "ia-writer",
    label: "iA Writer",
    href: "iawriter://",
    note: "Opens the app on this device. A direct link to a specific document is possible if you generate a URL Commands auth token in iA Writer's settings — ask and we'll wire it up.",
    isLocalApp: true,
  },
];
