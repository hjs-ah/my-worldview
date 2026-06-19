"use client";

import { useCallback, useState } from "react";
import { DEFAULT_NAV_ITEMS, type NavId, type NavItem } from "@/lib/nav-config";

export type NavPosition = "left" | "top";

const ORDER_KEY = "hub:nav-order";
const POSITION_KEY = "hub:nav-position";
const COLLAPSED_KEY = "hub:nav-collapsed";

function reorderByIds(ids: NavId[]): NavItem[] {
  const byId = new Map(DEFAULT_NAV_ITEMS.map((item) => [item.id, item]));
  const ordered = ids.map((id) => byId.get(id)).filter(Boolean) as NavItem[];
  // Append any new items that weren't in the saved order yet
  const missing = DEFAULT_NAV_ITEMS.filter((item) => !ids.includes(item.id));
  return [...ordered, ...missing];
}

// Lazy useState initializers run once, synchronously, on first render only —
// the correct way to read an external source (localStorage) without an
// effect-driven setState cascade. Each guards on `typeof window` so the
// server-rendered pass (which has no localStorage) returns stable defaults;
// the root layout sets suppressHydrationWarning to allow the client's first
// paint to differ from the server's for this client-only component tree.

function readInitialItems(): NavItem[] {
  if (typeof window === "undefined") return DEFAULT_NAV_ITEMS;
  try {
    const savedOrder = localStorage.getItem(ORDER_KEY);
    if (savedOrder) {
      const ids = JSON.parse(savedOrder) as NavId[];
      return reorderByIds(ids);
    }
  } catch {
    /* ignore */
  }
  return DEFAULT_NAV_ITEMS;
}

function readInitialPosition(): NavPosition {
  if (typeof window === "undefined") return "left";
  try {
    const saved = localStorage.getItem(POSITION_KEY);
    if (saved === "left" || saved === "top") return saved;
  } catch {
    /* ignore */
  }
  return "left";
}

function readInitialCollapsed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(COLLAPSED_KEY) === "1";
  } catch {
    return false;
  }
}

export function useNavPreferences() {
  const [items, setItems] = useState<NavItem[]>(readInitialItems);
  const [position, setPositionState] = useState<NavPosition>(readInitialPosition);
  const [collapsed, setCollapsed] = useState<boolean>(readInitialCollapsed);
  // True once this hook has rendered on the client at least once. Used by
  // consumers to avoid flashing server-default layout before client prefs
  // (read above) are painted. Since the lazy initializers above already read
  // the real values synchronously on the client's first render, this is
  // really just "are we past hydration" rather than a second data load.
  const [hydrated] = useState<boolean>(() => typeof window !== "undefined");

  const reorder = useCallback((next: NavItem[]) => {
    setItems(next);
    try {
      localStorage.setItem(ORDER_KEY, JSON.stringify(next.map((i) => i.id)));
    } catch {
      /* ignore */
    }
  }, []);

  const setPosition = useCallback((next: NavPosition) => {
    setPositionState(next);
    try {
      localStorage.setItem(POSITION_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const toggleCollapsed = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(COLLAPSED_KEY, next ? "1" : "0");
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  return { items, reorder, position, setPosition, collapsed, toggleCollapsed, hydrated };
}
