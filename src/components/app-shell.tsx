"use client";

import { useState } from "react";
import { NavShell } from "@/components/nav/nav-shell";
import { ChatPanel } from "@/components/nav/chat-panel";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <NavShell onOpenChat={() => setChatOpen((v) => !v)}>{children}</NavShell>
      <ChatPanel open={chatOpen} onClose={() => setChatOpen(false)} />
    </>
  );
}
