export function EmptyNotebookIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 120"
      fill="none"
      className={className}
      role="img"
      aria-hidden="true"
    >
      {/* Open notebook, slightly tilted — warm line-drawn style rather than
          a geometric icon, in the spirit of a sketched character without
          reusing any specific reference artwork. */}
      <g transform="rotate(-3 80 65)">
        {/* Left page */}
        <path
          d="M28 38 C 27 36, 29 34, 32 34 L 78 32 L 79 96 L 33 99 C 29 99, 27 97, 27 94 Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Right page */}
        <path
          d="M132 38 C 133 36, 131 34, 128 34 L 82 32 L 81 96 L 127 99 C 131 99, 133 97, 133 94 Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Spine */}
        <path d="M79 32 L 81 32 L 81 96 L 79 96 Z" stroke="currentColor" strokeWidth="1.4" fill="none" />

        {/* Lines of "writing" on left page — varied length, hand-set */}
        <line x1="36" y1="48" x2="68" y2="47" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.55" />
        <line x1="36" y1="56" x2="72" y2="55" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.55" />
        <line x1="36" y1="64" x2="60" y2="63" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.55" />
        <line x1="36" y1="72" x2="70" y2="71" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.55" />

        {/* Right page stays blank — the page being written on */}

        {/* Pen, resting diagonally across the gutter */}
        <g transform="rotate(38 96 60)">
          <rect x="92" y="30" width="5" height="58" rx="2.5" stroke="currentColor" strokeWidth="1.4" fill="none" />
          <path d="M92 30 L 94.5 22 L 97 30 Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" fill="none" />
          <line x1="92" y1="42" x2="97" y2="42" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
        </g>
      </g>

      {/* A few loose marks near the pen tip, suggesting motion / fresh ink */}
      <path
        d="M104 90 q 4 2 7 -1"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />
      <path
        d="M110 94 q 3 1.5 5 -0.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
        opacity="0.3"
      />
    </svg>
  );
}
