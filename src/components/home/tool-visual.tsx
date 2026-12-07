import type { ToolGlyphName } from "@/lib/toolkit";

type ToolGlyphProps = {
  tool: ToolGlyphName;
  className?: string;
};

/**
 * Line drawings of what each core tool does, not charts. Each drawing is
 * decorative: the tool name and published detail sit next to it in the card.
 * The highlighted row, cell, caret and connection dot are animated only while
 * the card is hovered on a fine pointer with motion allowed.
 */
export function ToolGlyph({ tool, className }: ToolGlyphProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 120 72"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {tool === "sql" ? (
        <>
          <g opacity="0.55">
            <rect x="12" y="10" width="96" height="52" rx="3" strokeWidth="1.25" />
            <path
              d="M12 22h96M36 22v40M78 22v40"
              strokeWidth="1.25"
              opacity="0.5"
            />
            <circle cx="19" cy="16" r="1.4" fill="currentColor" stroke="none" opacity="0.7" />
            <circle cx="25" cy="16" r="1.4" fill="currentColor" stroke="none" opacity="0.45" />
            <path d="M43 30h14M43 37h21M43 44h10" strokeWidth="1.25" opacity="0.75" />
            <path d="M85 30h16M85 37h10M85 44h14" strokeWidth="1.25" opacity="0.45" />
          </g>
          <g className="tool-glyph-pulse" fill="currentColor" stroke="none">
            <rect x="14" y="49" width="92" height="10" rx="2" opacity="0.14" />
            <rect x="43" y="53" width="20" height="2.4" rx="1.2" opacity="0.95" />
            <rect x="85" y="53" width="13" height="2.4" rx="1.2" opacity="0.55" />
          </g>
        </>
      ) : null}

      {tool === "excel" ? (
        <>
          <g opacity="0.55">
            <rect x="16" y="10" width="88" height="52" rx="3" strokeWidth="1.25" />
            <path
              d="M33 10v52M50 10v52M67 10v52M84 10v52"
              strokeWidth="1.25"
              opacity="0.4"
            />
            <path
              d="M16 23h88M16 36h88M16 49h88"
              strokeWidth="1.25"
              opacity="0.4"
            />
            <path d="M16 10h17v13H16" fill="currentColor" stroke="none" opacity="0.08" />
          </g>
          <g className="tool-glyph-pulse">
            <rect
              x="50"
              y="36"
              width="17"
              height="13"
              fill="currentColor"
              stroke="none"
              opacity="0.18"
            />
            <rect x="50" y="36" width="17" height="13" strokeWidth="1.25" />
            <path d="M55 42.5h7M58.5 39v7" strokeWidth="1.25" opacity="0.85" />
          </g>
        </>
      ) : null}

      {tool === "python" ? (
        <>
          <g opacity="0.55">
            <rect x="12" y="10" width="96" height="52" rx="4" strokeWidth="1.25" />
            <path d="M12 22h96" strokeWidth="1.25" opacity="0.5" />
            <circle cx="20" cy="16" r="1.4" fill="currentColor" stroke="none" opacity="0.6" />
            <circle cx="26" cy="16" r="1.4" fill="currentColor" stroke="none" opacity="0.4" />
            <circle cx="32" cy="16" r="1.4" fill="currentColor" stroke="none" opacity="0.25" />
          </g>
          <g fill="currentColor" stroke="none" opacity="0.75">
            <rect x="22" y="30" width="10" height="2.4" rx="1.2" />
            <rect x="36" y="30" width="26" height="2.4" rx="1.2" opacity="0.6" />
            <rect x="28" y="38" width="20" height="2.4" rx="1.2" opacity="0.6" />
            <rect x="52" y="38" width="14" height="2.4" rx="1.2" />
            <rect x="22" y="46" width="8" height="2.4" rx="1.2" opacity="0.45" />
            <rect x="34" y="46" width="22" height="2.4" rx="1.2" opacity="0.6" />
          </g>
          <rect
            className="tool-glyph-blink"
            x="60"
            y="45"
            width="7"
            height="4"
            rx="0.5"
            fill="currentColor"
            stroke="none"
            opacity="0.9"
          />
        </>
      ) : null}

      {tool === "postgresql" ? (
        <>
          <g opacity="0.55">
            <ellipse cx="56" cy="17" rx="26" ry="7.5" strokeWidth="1.25" />
            <path
              d="M30 17v34c0 4.2 11.6 7.5 26 7.5s26-3.3 26-7.5V17"
              strokeWidth="1.25"
            />
            <path
              d="M30 30c0 4.2 11.6 7.5 26 7.5s26-3.3 26-7.5"
              strokeWidth="1.25"
              opacity="0.5"
            />
            <path
              d="M30 43c0 4.2 11.6 7.5 26 7.5s26-3.3 26-7.5"
              strokeWidth="1.25"
              opacity="0.5"
            />
            <path
              d="M82 24h12M94 24v18"
              strokeWidth="1.25"
              strokeDasharray="2 3"
              opacity="0.5"
            />
          </g>
          <g className="tool-glyph-pulse">
            <circle cx="94" cy="46" r="4.5" fill="currentColor" stroke="none" opacity="0.2" />
            <circle cx="94" cy="46" r="2" fill="currentColor" stroke="none" />
          </g>
        </>
      ) : null}
    </svg>
  );
}
