"use client";

const BAR_COUNT = 5;

/**
 * Animated bar waveform shown while voice capture is active. This is a
 * stylized indicator (not a real audio amplitude visualization — the Web
 * Speech API doesn't expose raw audio levels), but it reads clearly as
 * "listening" and matches the greyscale, low-motion aesthetic.
 */
export function VoiceWaveform({ active }: { active: boolean }) {
  // Stagger each bar's animation with a different delay so they don't
  // pulse in lockstep — reads more like real audio activity.
  return (
    <div className="flex items-center gap-[3px] h-4" aria-hidden="true">
      {Array.from({ length: BAR_COUNT }).map((_, i) => (
        <span
          key={i}
          className="w-[2.5px] bg-foreground rounded-full"
          style={{
            height: active ? undefined : "4px",
            animation: active
              ? `voice-bar 0.9s ease-in-out ${i * 0.12}s infinite`
              : "none",
          }}
        />
      ))}
      <style jsx>{`
        @keyframes voice-bar {
          0%,
          100% {
            height: 4px;
          }
          50% {
            height: 16px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          span {
            animation: none !important;
            height: 8px !important;
          }
        }
      `}</style>
    </div>
  );
}
