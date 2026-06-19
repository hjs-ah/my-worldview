"use client";

import { useCallback, useEffect, useState } from "react";
import { NavShell } from "@/components/nav/nav-shell";
import { ChatPanel } from "@/components/nav/chat-panel";
import { CommandPalette } from "@/components/command-palette";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [chatOpen, setChatOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [chatSeed, setChatSeed] = useState<string | undefined>(undefined);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      if (isCmdK) {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <NavShell onOpenChat={() => setChatOpen((v) => !v)} onOpenSearch={openPalette}>
        {children}
      </NavShell>
      <ChatPanel open={chatOpen} onClose={() => setChatOpen(false)} initialQuery={chatSeed} />
      <CommandPalette
        open={paletteOpen}
        onClose={closePalette}
        onSubmit={(query) => {
          setChatSeed(query);
          setChatOpen(true);
        }}
      />
    </>
  );
}
