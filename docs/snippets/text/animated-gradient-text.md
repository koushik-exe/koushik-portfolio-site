# Animated Gradient Text

- **Category:** text
- **Source:** Magic UI — <https://magicui.design/docs/components/animated-gradient-text>
- **Author:** dillionverma
- **Original date:** 2024-04-09
- **Stored:** 2026-12-03
- **Status:** reference only — **allowed from 3.3 (2026-12-03)**. Gradient text and looping are
  legal now. Fix the missing React import before use.

Text filled with a horizontal gradient that scrolls forever, cycling between two colours.

## Why it was rejected (before 3.3)

> 3.2 (2026-12-03) removed the motion bans and 3.3 removed the visual bans. Every bullet below is
> historical.

It is gradient text in two hard-coded colours:

1. **Section 1.3:** "Gradients of any kind, **including gradient text**." Removed in 3.3.
2. **Section 1.3:** "Autoplaying or looping motion." Removed in 3.2.
3. **Section 1.3:** "Neon colors, glow effects." Removed in 3.3.
4. **Section 0:** hard-coded default props. Allowed now; tokens are preferred for reused values.

A static version is just coloured text; a moving version is legal. Add the reduced-motion path.

## Original installation

```bash
npx shadcn@latest add @magicui/animated-gradient-text
```

## Source code

```tsx
import { type ComponentPropsWithoutRef } from "react"

import { cn } from "@/lib/utils"

export interface AnimatedGradientTextProps extends ComponentPropsWithoutRef<"div"> {
  speed?: number
  colorFrom?: string
  colorTo?: string
}

export function AnimatedGradientText({
  children,
  className,
  speed = 1,
  colorFrom = "#ffaa40",
  colorTo = "#9c40ff",
  ...props
}: AnimatedGradientTextProps) {
  return (
    <span
      style={
        {
          "--bg-size": `${speed * 300}%`,
          "--color-from": colorFrom,
          "--color-to": colorTo,
        } as React.CSSProperties
      }
      className={cn(
        `animate-gradient inline bg-linear-to-r from-(--color-from) via-(--color-to) to-(--color-from) bg-size-[var(--bg-size)_100%] bg-clip-text text-transparent`,
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
```

## Required CSS

```css
@theme inline {
  --animate-gradient: gradient 8s linear infinite;

  @keyframes gradient {
    to {
      background-position: var(--bg-size, 300%) 0;
    }
  }
}
```

## Usage

```tsx
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text"
```

```tsx
<AnimatedGradientText>Animated Gradient Text</AnimatedGradientText>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `node` | `-` | Content |
| `className` | `string` | `-` | Class applied to the span |
| `speed` | `number` | `1` | Speed multiplier (scales `--bg-size`) |
| `colorFrom` | `string` | `"#ffaa40"` | Start colour |
| `colorTo` | `string` | `"#9c40ff"` | End colour |

## Notes for this project

Technical defects, recorded because they are instructive even for a reference-only component:

1. **`React.CSSProperties` with no `React` import.** The file imports only
   `type ComponentPropsWithoutRef` from `react`, then casts to `React.CSSProperties`. This project's
   `tsconfig.json` has no `allowUmdGlobalAccess`, so in a module file that is a hard
   `TS2503: Cannot find namespace 'React'`. The snippet does not compile as pasted — you would need
   `import type { CSSProperties } from "react"`.
2. **The props type is for the wrong element.** `extends ComponentPropsWithoutRef<"div">` but the
   render returns a `<span>`. Callers could pass `div`-only attributes that silently land on a span.
3. **`text-transparent` is the forced-colors trap.** In Windows High Contrast mode the fill can
   disappear completely, leaving an empty block. Unlike Shiny Text, there is no translucent text
   colour to fall back to.
4. **No `prefers-reduced-motion` handling.** 8s infinite loop, unconditionally.
5. **`speed` changes the background size, not the duration.** Setting `speed={2}` makes the gradient
   tile shorter rather than moving faster — the prop name lies. A rebuild would animate
   `animation-duration` instead.

### Note on the reference shelf

From 3.3 none of the text snippets is rejected for its look. Magic UI's gradient and glow effects
are legal now; the shelf keeps them as references and records the real defects instead. The useful
output is still the defect list, so the same request does not get re-litigated every few weeks.
