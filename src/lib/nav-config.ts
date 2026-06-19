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
  LayoutGrid,
} from "lucide-react";

export type NavId =
  | "home"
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
  { id: "home", label: "Home", href: "/", icon: LayoutGrid },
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

export function isNavItemActive(item: NavItem, pathname: string | null): boolean {
  if (!pathname) return false;
  if (item.href === "/") return pathname === "/";
  return pathname.startsWith(item.href);
}
