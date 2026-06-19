"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  PanelLeftClose,
  PanelLeftOpen,
  GripVertical,
  MessageCircle,
  Settings,
  LayoutGrid,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavPreferences } from "@/hooks/use-nav-preferences";
import { ThemeToggle } from "@/components/nav/theme-toggle";
import { MobileTabBar } from "@/components/nav/mobile-tab-bar";
import { isNavItemActive, type NavItem } from "@/lib/nav-config";

export function NavShell({
  children,
  onOpenChat,
  onOpenSearch,
}: {
  children: React.ReactNode;
  onOpenChat: () => void;
  onOpenSearch: () => void;
}) {
  const { items, reorder, position, collapsed, toggleCollapsed, hydrated } =
    useNavPreferences();
  const pathname = usePathname();
  const [dragId, setDragId] = useState<string | null>(null);

  function handleDrop(targetId: string) {
    if (!dragId || dragId === targetId) return;
    const from = items.findIndex((i) => i.id === dragId);
    const to = items.findIndex((i) => i.id === targetId);
    if (from === -1 || to === -1) return;
    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    reorder(next);
    setDragId(null);
  }

  if (!hydrated) {
    // Prevent layout flash before localStorage prefs load
    return <div className="min-h-screen bg-background" />;
  }

  const isTop = position === "top";

  return (
    <div className={cn("min-h-screen bg-background", isTop ? "sm:flex sm:flex-col" : "sm:flex")}>
      <nav
        className={cn(
          "hidden shrink-0 bg-background-raised border-border sm:flex z-20",
          isTop
            ? "flex-row items-center h-12 border-b px-3 gap-1"
            : cn(
                "flex-col border-r py-3",
                collapsed ? "w-[52px] items-center px-2" : "w-[212px] px-3"
              )
        )}
      >
        {/* Brand / collapse toggle */}
        <div
          className={cn(
            "flex items-center",
            isTop ? "mr-3" : "mb-4 w-full justify-between"
          )}
        >
          {!isTop && !collapsed && (
            <span className="font-mono text-[11px] tracking-wider text-foreground-faint uppercase select-none">
              My Worldview
            </span>
          )}
          {!isTop && (
            <button
              type="button"
              onClick={toggleCollapsed}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="text-foreground-faint hover:text-foreground transition-colors p-1"
            >
              {collapsed ? (
                <PanelLeftOpen size={16} strokeWidth={1.75} />
              ) : (
                <PanelLeftClose size={16} strokeWidth={1.75} />
              )}
            </button>
          )}
          {isTop && (
            <span className="font-mono text-[11px] tracking-wider text-foreground-faint uppercase select-none px-1">
              My Worldview
            </span>
          )}
        </div>

        {!isTop && (
          <button
            type="button"
            onClick={onOpenSearch}
            title="Search (⌘K)"
            className={cn(
              "flex items-center gap-2.5 text-[13px] text-foreground-muted hover:text-foreground hover:bg-grey-100/60 transition-colors mb-3",
              collapsed ? "h-9 w-9 justify-center self-center" : "h-9 px-2.5 w-full"
            )}
          >
            <Search size={15} strokeWidth={1.75} className="shrink-0" />
            {!collapsed && (
              <>
                <span>Search</span>
                <kbd className="ml-auto font-mono text-[10px] text-foreground-faint">⌘K</kbd>
              </>
            )}
          </button>
        )}
        {isTop && (
          <button
            type="button"
            onClick={onOpenSearch}
            title="Search (⌘K)"
            className="flex items-center gap-1.5 h-8 px-2.5 text-[13px] text-foreground-muted hover:text-foreground hover:bg-grey-100/60 transition-colors"
          >
            <Search size={14} strokeWidth={1.75} />
          </button>
        )}

        {/* Nav items */}
        <ul
          className={cn(
            "flex gap-0.5",
            isTop ? "flex-row items-center flex-1" : "flex-col flex-1 w-full"
          )}
        >
          {items.map((item) => (
            <NavRow
              key={item.id}
              item={item}
              active={isNavItemActive(item, pathname)}
              collapsed={!isTop && collapsed}
              isTop={isTop}
              draggable={!isTop}
              onDragStart={() => setDragId(item.id)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(item.id)}
              isDragging={dragId === item.id}
            />
          ))}
        </ul>

        {/* Utility row: chat, settings, theme */}
        <div
          className={cn(
            "flex gap-0.5",
            isTop
              ? "flex-row items-center ml-auto"
              : "flex-col w-full pt-3 mt-3 border-t border-border"
          )}
        >
          <UtilityButton
            icon={MessageCircle}
            label="Ask Claude"
            collapsed={!isTop && collapsed}
            isTop={isTop}
            onClick={onOpenChat}
          />
          <Link href="/settings" className="contents">
            <UtilityButton
              icon={Settings}
              label="Settings"
              collapsed={!isTop && collapsed}
              isTop={isTop}
              active={pathname?.startsWith("/settings") ?? false}
            />
          </Link>
          <div className={cn(isTop ? "ml-1" : "mt-2", !isTop && collapsed && "flex justify-center")}>
            <ThemeToggle compact={!isTop && collapsed} />
          </div>
        </div>
      </nav>

      <main className="flex-1 min-w-0 min-h-screen pb-14 sm:pb-0">{children}</main>

      <MobileTabBar items={items} onOpenChat={onOpenChat} />
    </div>
  );
}

function NavRow({
  item,
  active,
  collapsed,
  isTop,
  draggable,
  onDragStart,
  onDragOver,
  onDrop,
  isDragging,
}: {
  item: NavItem;
  active: boolean;
  collapsed: boolean;
  isTop: boolean;
  draggable: boolean;
  onDragStart: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: () => void;
  isDragging: boolean;
}) {
  const Icon = item.icon;
  return (
    <li
      draggable={draggable}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      className={cn("group relative", isDragging && "opacity-40")}
    >
      <Link
        href={item.href}
        title={collapsed ? item.label : undefined}
        className={cn(
          "flex items-center gap-2.5 text-[13px] transition-colors relative",
          isTop
            ? "h-8 px-3"
            : collapsed
            ? "h-9 w-9 justify-center"
            : "h-9 px-2.5 w-full",
          active
            ? "bg-foreground text-background"
            : "text-foreground-muted hover:text-foreground hover:bg-grey-100/60"
        )}
      >
        {active && !isTop && !collapsed && (
          <span className="absolute -left-3 top-1/2 -translate-y-1/2 h-4 w-[2px] bg-foreground" />
        )}
        <Icon size={15} strokeWidth={1.75} className="shrink-0" />
        {(!collapsed || isTop) && <span className="truncate">{item.label}</span>}
        {!isTop && !collapsed && item.count !== undefined && (
          <span className="ml-auto font-mono text-[10px] text-foreground-faint tabular-nums">
            {item.count}
          </span>
        )}
        {!isTop && !collapsed && draggable && (
          <GripVertical
            size={13}
            strokeWidth={1.5}
            className="ml-auto opacity-0 group-hover:opacity-40 shrink-0 cursor-grab"
          />
        )}
      </Link>
    </li>
  );
}

function UtilityButton({
  icon: Icon,
  label,
  collapsed,
  isTop,
  active,
  onClick,
}: {
  icon: typeof LayoutGrid;
  label: string;
  collapsed: boolean;
  isTop: boolean;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={collapsed ? label : undefined}
      className={cn(
        "flex items-center gap-2.5 text-[13px] transition-colors w-full",
        isTop ? "h-8 px-3 w-auto" : collapsed ? "h-9 w-9 justify-center" : "h-9 px-2.5",
        active
          ? "bg-foreground text-background"
          : "text-foreground-muted hover:text-foreground hover:bg-grey-100/60"
      )}
    >
      <Icon size={15} strokeWidth={1.75} className="shrink-0" />
      {(!collapsed || isTop) && <span className="truncate">{label}</span>}
    </button>
  );
}
