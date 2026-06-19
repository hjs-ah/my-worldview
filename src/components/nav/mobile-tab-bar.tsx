"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MoreHorizontal, MessageCircle, Settings, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { isNavItemActive, type NavItem } from "@/lib/nav-config";

const MAX_VISIBLE = 4;

export function MobileTabBar({
  items,
  onOpenChat,
}: {
  items: NavItem[];
  onOpenChat: () => void;
}) {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  const visible = items.slice(0, MAX_VISIBLE);
  const overflow = items.slice(MAX_VISIBLE);
  const hasOverflow = overflow.length > 0;

  function isActive(item: NavItem) {
    return isNavItemActive(item, pathname);
  }

  const overflowActive = overflow.some(isActive) || pathname?.startsWith("/settings");

  return (
    <>
      {/* Overflow sheet */}
      {moreOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/20 sm:hidden"
          onClick={() => setMoreOpen(false)}
          aria-hidden="true"
        />
      )}
      <div
        className={cn(
          "fixed bottom-[56px] left-0 right-0 z-50 bg-background-raised border-t border-border sm:hidden transition-transform duration-150",
          moreOpen ? "translate-y-0" : "translate-y-full pointer-events-none"
        )}
      >
        <div className="flex items-center justify-between px-4 h-10 border-b border-border">
          <span className="font-mono text-[10px] uppercase tracking-wider text-foreground-faint">
            More
          </span>
          <button
            type="button"
            onClick={() => setMoreOpen(false)}
            aria-label="Close"
            className="text-foreground-faint p-1"
          >
            <X size={14} strokeWidth={1.75} />
          </button>
        </div>
        <ul className="py-1">
          {overflow.map((item) => {
            const Icon = item.icon;
            const active = isActive(item);
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => setMoreOpen(false)}
                  className={cn(
                    "flex items-center gap-3 h-11 px-4 text-[14px]",
                    active ? "text-foreground font-medium" : "text-foreground-muted"
                  )}
                >
                  <Icon size={16} strokeWidth={1.75} />
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href="/settings"
              onClick={() => setMoreOpen(false)}
              className={cn(
                "flex items-center gap-3 h-11 px-4 text-[14px]",
                pathname?.startsWith("/settings") ? "text-foreground font-medium" : "text-foreground-muted"
              )}
            >
              <Settings size={16} strokeWidth={1.75} />
              Settings
            </Link>
          </li>
        </ul>
      </div>

      {/* Bottom tab bar */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 bg-background-raised border-t border-border flex items-stretch sm:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        {visible.map((item) => {
          const Icon = item.icon;
          const active = isActive(item);
          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "flex-1 flex flex-col items-center justify-center gap-0.5 h-14 text-[10px]",
                active ? "text-foreground" : "text-foreground-faint"
              )}
            >
              <Icon size={18} strokeWidth={active ? 2 : 1.75} />
              <span className="truncate max-w-full px-0.5">{item.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={onOpenChat}
          className="flex-1 flex flex-col items-center justify-center gap-0.5 h-14 text-[10px] text-foreground-faint"
        >
          <MessageCircle size={18} strokeWidth={1.75} />
          <span>Claude</span>
        </button>

        {hasOverflow && (
          <button
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
            className={cn(
              "flex-1 flex flex-col items-center justify-center gap-0.5 h-14 text-[10px]",
              overflowActive || moreOpen ? "text-foreground" : "text-foreground-faint"
            )}
          >
            <MoreHorizontal size={18} strokeWidth={overflowActive ? 2 : 1.75} />
            <span>More</span>
          </button>
        )}
      </nav>
    </>
  );
}
