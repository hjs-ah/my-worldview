"use client";

import { useState } from "react";
import { Mic, Square, X } from "lucide-react";
import { DOMAINS, type DomainId } from "@/lib/domains";
import { useVoiceCapture } from "@/hooks/use-voice-capture";
import { cn } from "@/lib/utils";

export function NoteComposer({
  defaultDomain,
  onSave,
  onCancel,
}: {
  defaultDomain: DomainId;
  onSave: (input: { title: string; body: string; domain: DomainId; tags: string[]; fromVoice?: boolean }) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [domain, setDomain] = useState<DomainId>(defaultDomain);
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [usedVoice, setUsedVoice] = useState(false);

  const voice = useVoiceCapture();

  function applyVoiceTranscript() {
    if (voice.transcript.trim()) {
      setBody((prev) => (prev ? `${prev} ${voice.transcript}` : voice.transcript));
      setUsedVoice(true);
    }
    voice.reset();
  }

  function handleVoiceToggle() {
    if (voice.listening) {
      voice.stop();
      applyVoiceTranscript();
    } else {
      voice.start();
    }
  }

  function addTag() {
    const t = tagInput.trim().replace(/^#/, "");
    if (t && !tags.includes(t)) setTags([...tags, t]);
    setTagInput("");
  }

  function removeTag(t: string) {
    setTags(tags.filter((x) => x !== t));
  }

  function handleSave() {
    if (!title.trim() && !body.trim()) return;
    onSave({
      title: title.trim() || body.slice(0, 60).trim() || "Untitled",
      body: body.trim(),
      domain,
      tags,
      fromVoice: usedVoice || undefined,
    });
  }

  return (
    <div className="border-b border-border px-6 py-4 flex flex-col gap-3 bg-background-editor">
      <input
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="bg-transparent text-[14px] font-medium outline-none placeholder:text-foreground-faint"
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Jot it down…"
        rows={4}
        className="bg-transparent text-[13px] font-[family-name:var(--font-body)] leading-relaxed outline-none placeholder:text-foreground-faint resize-none"
      />

      {voice.listening && (
        <div className="text-[12px] text-foreground-muted italic border-l-2 border-border-strong pl-2">
          {voice.transcript || "Listening…"}
        </div>
      )}
      {voice.error && (
        <div className="text-[12px] text-foreground-faint">{voice.error}</div>
      )}

      <div className="flex items-center gap-2 flex-wrap">
        <select
          value={domain}
          onChange={(e) => setDomain(e.target.value as DomainId)}
          className="bg-background border border-border rounded text-[12px] h-7 px-2 outline-none text-foreground-muted"
        >
          {DOMAINS.map((d) => (
            <option key={d.id} value={d.id}>
              {d.label}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-1 flex-wrap">
          {tags.map((t) => (
            <span
              key={t}
              className="inline-flex items-center gap-1 font-mono text-[10px] border border-border rounded px-1.5 h-6 text-foreground-muted"
            >
              #{t}
              <button type="button" onClick={() => removeTag(t)} aria-label={`Remove tag ${t}`}>
                <X size={10} strokeWidth={2} />
              </button>
            </span>
          ))}
          <input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                addTag();
              }
            }}
            placeholder="+ tag"
            className="bg-transparent font-mono text-[10px] w-16 outline-none placeholder:text-foreground-faint h-6"
          />
        </div>

        <button
          type="button"
          onClick={handleVoiceToggle}
          title={voice.supported ? "Voice capture" : "Not supported in this browser"}
          disabled={!voice.supported}
          className={cn(
            "ml-auto h-7 w-7 flex items-center justify-center border transition-colors shrink-0",
            voice.listening
              ? "border-foreground bg-foreground text-background"
              : "border-border text-foreground-muted hover:text-foreground disabled:opacity-30"
          )}
        >
          {voice.listening ? <Square size={11} strokeWidth={2} /> : <Mic size={13} strokeWidth={1.75} />}
        </button>
      </div>

      <div className="flex items-center gap-2 justify-end pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="h-7 px-3 text-[12px] text-foreground-muted hover:text-foreground transition-colors"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSave}
          className="h-7 px-3 text-[12px] bg-foreground text-background hover:opacity-85 transition-opacity"
        >
          Save note
        </button>
      </div>
    </div>
  );
}
