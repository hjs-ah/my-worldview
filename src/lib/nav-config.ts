import type { LucideIcon } from "lucide-react";
import {
  StickyNote,
  CheckSquare,
  BookOpen,
  Wrench,
  FolderGit2,
  NotebookPen,
  MessageCircle,
  Settings,
  CalendarDays,
} from "lucide-react";

export type NavId =
  | "notes"
  | "tasks"
  | "journal"
  | "theology"
  | "tools"
  | "projects"
  | "calendar";

export interface NavItem {
  id: NavId;
  label: string;
  href: string;
  icon: LucideIcon;
  /** Optional live count, e.g. open tasks. Rendered in mono. */
  count?: number;
}

// Default order — user can drag to reorder; persisted to localStorage
// under "hub:nav-order" and (later) synced to the user's settings row.
export const DEFAULT_NAV_ITEMS: NavItem[] = [
  { id: "notes", label: "Notes", href: "/notes", icon: StickyNote },
  { id: "tasks", label: "Tasks", href: "/tasks", icon: CheckSquare },
  { id: "journal", label: "Journal", href: "/journal", icon: NotebookPen },
  { id: "calendar", label: "Calendar", href: "/calendar", icon: CalendarDays },
  { id: "theology", label: "Theology", href: "/theology", icon: BookOpen },
  { id: "projects", label: "Projects", href: "/projects", icon: FolderGit2 },
  { id: "tools", label: "Tools", href: "/tools", icon: Wrench },
];

export const UTILITY_NAV_ITEMS = [
  { id: "chat" as const, label: "Ask Claude", icon: MessageCircle },
  { id: "settings" as const, label: "Settings", href: "/settings", icon: Settings },
];
