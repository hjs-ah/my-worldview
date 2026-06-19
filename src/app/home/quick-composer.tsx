"use client";

import { useMemo, useState } from "react";
import { Mic, Square, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { useVoiceCapture } from "@/hooks/use-voice-capture";
import { VoiceWaveform } from "@/components/voice-waveform";
import type { DomainId } from "@/lib/domains";

const EXPAND_WORD_THRESHOLD = 50;

export function QuickComposer({
  onSave,
}: {
  onSave: (input: { title: string; body: string; domain: DomainId; tags: string[]; fromVoice?: boolean }) => void;
}) {
  const [text, setText] = useState("");
  const [usedVoice, setUsedVoice] = useState(false);
  const voice = useVoiceCapture();

  const wordCount = useMemo(
    () => text.trim().split(/\s+/).filter(Boolean).length,
    [text]
  );
  const expanded = wordCount >= EXPAND_WORD_THRESHOLD || text.includes("\n");

  function handleVoiceToggle() {
    if (voice.listening) {
      voice.stop();
      if (voice.transcript.trim()) {
        setText((prev) => (prev ? `${prev} ${voice.transcript}` : voice.transcript));
        setUsedVoice(true);
      }
      voice.reset();
    } else {
      voice.start();
    }
  }

  function handleSave() {
    const trimmed = text.trim();
    if (!trimmed) return;
    const firstLine = trimmed.split("\n")[0];
    onSave({
      title: firstLine.slice(0, 60),
      body: trimmed,
      domain: "general",
      tags: [],
      fromVoice: usedVoice || undefined,
    });
    setText("");
    setUsedVoice(false);
  }

  return (
    <div
      className={cn(
        "border border-border-strong bg-background-raised rounded-md overflow-hidden transition-[height] duration-150",
        "flex flex-col"
      )}
    >
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            handleSave();
          }
        }}
        placeholder="What's on your mind?"
        rows={expanded ? 8 : 2}
        className={cn(
          "w-full bg-transparent resize-none outline-none px-4 py-3 text-[14px] leading-relaxed font-[family-name:var(--font-body)] placeholder:text-foreground-faint transition-all duration-150"
        )}
      />

      {voice.listening && (
        <div className="px-4 pb-2 flex items-center gap-2">
          <VoiceWaveform active={voice.listening} />
          <span className="text-[11px] text-foreground-faint italic truncate">
            {voice.transcript || "Listening…"}
          </span>
        </div>
      )}
      {voice.error && (
        <div className="px-4 pb-2 text-[11px] text-foreground-faint">{voice.error}</div>
      )}

      <div className="flex items-center justify-between px-3 pb-3 pt-1">
        <span className="font-mono text-[10px] text-foreground-faint">
          {wordCount > 0 ? `${wordCount} words` : "⌘ + Enter to save"}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleVoiceToggle}
            disabled={!voice.supported}
            title={voice.supported ? "Voice capture" : "Not supported in this browser"}
            className={cn(
              "h-7 w-7 flex items-center justify-center border transition-colors shrink-0",
              voice.listening
                ? "border-foreground bg-foreground text-background"
                : "border-border text-foreground-muted hover:text-foreground disabled:opacity-30"
            )}
          >
            {voice.listening ? <Square size={11} strokeWidth={2} /> : <Mic size={13} strokeWidth={1.75} />}
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={!text.trim()}
            className="h-7 px-3 flex items-center gap-1.5 text-[12px] bg-foreground text-background hover:opacity-85 transition-opacity disabled:opacity-30"
          >
            <Send size={11} strokeWidth={2} />
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
