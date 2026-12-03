# Animated Shiny Text

- **Category:** text
- **Source:** Magic UI — <https://magicui.design/docs/components/animated-shiny-text>
- **Author:** dillionverma
- **Original date:** 2024-01-16
- **Stored:** 2026-12-03
- **Status:** reference only — **allowed from 3.3 (2026-12-03)**. Gradient text and looping are
  legal now. Add a reduced-motion path and check contrast before use.

A gradient glare that pans across the glyphs on an 8s loop, making the text look like it is
shimmering.

## Why it was rejected (before 3.3)

> 3.2 (2026-12-03) removed the motion bans and 3.3 removed the visual bans. Every bullet below is
> historical. The contrast warning is still worth checking.

The rules that used to kill it:

1. **Section 1.3:** "Gradients of any kind, including gradient text and gradient borders." Removed
   in 3.3.
2. **Section 1.3:** "Autoplaying or looping motion." Removed in 3.2.
3. **Section 1.3:** "Neon colors, glow effects." Removed in 3.3.
4. **Section 0:** hard-coded values. Allowed now; tokens are preferred for anything reused.

The accessibility point still stands: the text colour changes over time, so its contrast ratio
cannot be guaranteed at every moment. Check the worst frame in both themes.

## Original installation

```bash
npx shadcn@latest add @magicui/animated-shiny-text
```

## Source code

```tsx
import {
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type FC,
} from "react"

import { cn } from "@/lib/utils"

export interface AnimatedShinyTextProps extends ComponentPropsWithoutRef<"span"> {
  shimmerWidth?: number
}

export const AnimatedShinyText: FC<AnimatedShinyTextProps> = ({
  children,
  className,
  shimmerWidth = 100,
  ...props
}) => {
  return (
    <span
      style={
        {
          "--shiny-width": `${shimmerWidth}px`,
        } as CSSProperties
      }
      className={cn(
        "mx-auto max-w-md text-neutral-600/70 dark:text-neutral-400/70",

        // Shine effect
        "animate-shiny-text bg-size-[var(--shiny-width)_100%] bg-clip-text bg-position-[0_0] bg-no-repeat [transition:background-position_1s_cubic-bezier(.6,.6,0,1)_infinite]",

        // Shine gradient
        "bg-linear-to-r from-transparent via-black/80 via-50% to-transparent dark:via-white/80",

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
  --animate-shiny-text: shiny-text 8s infinite;

  @keyframes shiny-text {
    0%,
    90%,
    100% {
      background-position: calc(-100% - var(--shiny-width)) 0;
    }
    30%,
    60% {
      background-position: calc(100% + var(--shiny-width)) 0;
    }
  }
}
```

## Usage

```tsx
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text"
```

```tsx
<AnimatedShinyText>Hello</AnimatedShinyText>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `node` | `-` | The text to be shimmered |
| `className` | `string` | `-` | Class applied to the shimmer |
| `shimmerWidth` | `number` | `100` | Width of the shimmer in pixels |

## Notes for this project

1. **Contrast fluctuates by design.** The base text is `text-neutral-600/70` — already translucent —
   and the shine is painted through the glyphs. The visible colour changes every frame of the loop,
   so there is no single contrast ratio to check against WCAG. A static check can pass while the
   shimmer fails.
2. **`mx-auto max-w-md` is baked in.** The component forces itself to centre and cap at `28rem`. Any
   use would need `!` overrides or a `className` fight. A wrapper that dictates layout is a smell.
3. **The `transition` is bogus.** `[transition:background-position_1s_..._infinite]` — `transition`
   has no `infinite` repeat value; only `animation` does. The movement comes entirely from the
   keyframe. Harmless dead CSS, but it is a good sign the author did not test that line.
4. **No `prefers-reduced-motion` handling.** Nothing stops the 8s loop.
5. **Depends on text alpha, not a mask.** Because the glyphs are translucent rather than
   `text-transparent`, the effect degrades to a faint tint if a user forces colours. That is luck,
   not design.

### If a subtle "new" or "live" marker is ever wanted

The legal version: a static accent-coloured label or a small dot in `--primary` next to the text, no
motion, no gradient. It signals the same thing without the glare. Ask before building.
