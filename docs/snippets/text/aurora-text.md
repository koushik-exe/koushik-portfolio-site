# Aurora Text

- **Category:** text
- **Source:** Magic UI — <https://magicui.design/docs/components/aurora-text>
- **Author:** Dillon (dillionverma)
- **Original date:** 2025-01-12
- **Stored:** 2026-12-03
- **Status:** reference only — **allowed from 3.3 (2026-12-03)**. Gradients, neon and looping
  motion are all legal now. Add a reduced-motion path before use.

Animated gradient text. Four hex colours flow across the glyphs while the block slowly rotates and
scales.

## Why it was rejected (before 3.3)

> 3.2 (2026-12-03) removed the motion bans and 3.3 removed the visual bans. Every bullet below is
> historical. The only real work left is the reduced-motion path and a readability judgement.

The rules that used to kill it:

1. **Section 1.3, anti-goals:** "Gradients of any kind, including gradient text and gradient
   borders." Removed in 3.3.
2. **Section 1.3:** "Autoplaying or looping motion." Removed in 3.2.
3. **Section 1.3:** "Neon colors, glow effects." Removed in 3.3.
4. **Section 1, colour rule:** hard-coded hex values. Allowed now; tokens are still preferred for
   anything reused.

The readability point stands as a judgement call: the animation rotates the text between `-5deg`
and `+5deg` while scaling it `0.9`–`1.1`. Use it where that suits the page, and give reduced-motion
users the still gradient.

## Original installation

```bash
npx shadcn@latest add @magicui/aurora-text
```

## Source code

```tsx
"use client"

import React, { memo } from "react"

interface AuroraTextProps {
  children: React.ReactNode
  className?: string
  colors?: string[]
  speed?: number
}

export const AuroraText = memo(
  ({
    children,
    className = "",
    colors = ["#FF0080", "#7928CA", "#0070F3", "#38bdf8"],
    speed = 1,
  }: AuroraTextProps) => {
    const gradientStyle = {
      backgroundImage: `linear-gradient(135deg, ${colors.join(", ")}, ${
        colors[0]
      })`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      animationDuration: `${10 / speed}s`,
    }

    return (
      <span className={`relative inline-block ${className}`}>
        <span className="sr-only">{children}</span>
        <span
          className="animate-aurora relative bg-size-[200%_auto] bg-clip-text text-transparent"
          style={gradientStyle}
          aria-hidden="true"
        >
          {children}
        </span>
      </span>
    )
  }
)

AuroraText.displayName = "AuroraText"
```

## Required CSS

```css
@theme inline {
  --animate-aurora: aurora 8s ease-in-out infinite alternate;

  @keyframes aurora {
    0% {
      background-position: 0% 50%;
      transform: rotate(-5deg) scale(0.9);
    }
    25% {
      background-position: 50% 100%;
      transform: rotate(5deg) scale(1.1);
    }
    50% {
      background-position: 100% 50%;
      transform: rotate(-3deg) scale(0.95);
    }
    75% {
      background-position: 50% 0%;
      transform: rotate(3deg) scale(1.05);
    }
    100% {
      background-position: 0% 50%;
      transform: rotate(-5deg) scale(0.9);
    }
  }
}
```

## Usage

```tsx
import { AuroraText } from "@/components/ui/aurora-text"
```

```tsx
<AuroraText>Aurora Text</AuroraText>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `className` | `string` | `""` | Class applied to the wrapper |
| `children` | `ReactNode` | `-` | Text content |
| `colors` | `string[]` | `["#FF0080", "#7928CA", "#0070F3", "#38bdf8"]` | Gradient stops |
| `speed` | `number` | `1` | Animation speed multiplier |

## Notes for this project

Technical observations, recorded for any gradient text we build:

1. **No `prefers-reduced-motion` handling.** Nothing pauses the `infinite` keyframe.
2. **`WebkitTextFillColor: transparent` is an accessibility trap.** In Windows High Contrast /
   forced-colors mode, and when a user overrides text colour, the fill can resolve to nothing and the
   text disappears entirely. The `sr-only` copy keeps screen readers working, but sighted users with
   low vision can lose the words.
3. **The text is duplicated.** `sr-only` plus the visible span means copy/paste and text selection
   grab it twice. The pattern itself is correct for screen readers (`aria-hidden` on the visual copy)
   — the duplication is only a selection annoyance.
4. **Pure CSS.** Unlike the other text snippets this needs no `motion` import, so it is cheap. That is
   the only point in its favour.

### If a colourful headline is requested

From 3.3 it is allowed: use this component or any gradient you like. A quieter option that keeps the
theme tokens is one accent colour (`--primary` or a documented accent) on a single emphasised word.
Both are valid; pick what suits the page.
