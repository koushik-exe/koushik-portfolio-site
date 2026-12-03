# Dia Text Reveal

- **Category:** text
- **Source:** Magic UI — <https://magicui.design/docs/components/dia-text-reveal>
- **Author:** magicuidesign (credit: [@chishiyac](https://github.com/chishiyac))
- **Original date:** 2026-04-13
- **Stored:** 2026-12-03
- **Status:** reference only — **allowed from 3.3 (2026-12-03)**. The gradient sweep is legal now.
  **Kept as the engineering reference** — it is the best-written snippet on the shelf and the
  pattern Phase 9 should copy.

A colour band sweeps left to right across a line of text, revealing it as the band passes, then
settles on `var(--foreground)`. Can rotate through an array of strings on repeat.

> 3.2 (2026-12-03) removed the motion bans and 3.3 removed the visual bans. The bullets below are
> historical.

## Why the effect was rejected (before 3.3)

1. **Section 1.3:** "Gradients of any kind, including gradient text." Removed in 3.3.
2. **Section 1.3:** "Neon colors, glow effects." Removed in 3.3.
3. **Section 1.3:** "Autoplaying or looping motion." Removed in 3.2.
4. **Section 1.3:** "Giant decorative type." Allowed in 3.3; it is a page-level judgement now.

## Why it is still the most valuable file here

Unlike the other five, this one was written by someone who understood the constraints:

- **It handles reduced motion properly.** `useReducedMotion()` jumps the sweep to `SWEEP_END`, which
  resolves to solid `textColor`. This is the only snippet so far that does the right thing.
- **The final colour is a theme token.** `textColor = "var(--foreground)"` — it does not hard-code
  the settled state.
- **`once` defaults to `true`**, so it does not replay on scroll-back.
- **`startOnView` is opt-out**, not opt-in.
- **It cleans up.** `stopRef.current?.()` plus `clearTimeout` in the effect return, and a ref holds
  the latest options so the effect does not re-run on every render.
- **`useMotionValue` + `useTransform`** instead of React state, so the sweep does not re-render per
  frame.

The legal version of this idea is a **clip-path wipe**: same reveal, no gradient, no colour sweep,
just the foreground text uncovered left to right (or a mask that slides). That is not this
component, but the timing, in-view gating, cleanup and reduced-motion logic all transfer directly.

## Original installation

```bash
npx shadcn@latest add @magicui/dia-text-reveal
```

## Source code

```tsx
"use client"

import { useEffect, useRef, useState } from "react"
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type HTMLMotionProps,
} from "motion/react"

import { cn } from "@/lib/utils"

const DEFAULT_COLORS = ["#c679c4", "#fa3d1d", "#ffb005", "#e1e1fe", "#0358f7"]
const BAND_HALF = 17
const SWEEP_START = -BAND_HALF
const SWEEP_END = 100 + BAND_HALF

const sweepEase = (t: number) =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2

function buildGradient(pos: number, colors: string[], textColor: string) {
  const bandStart = pos - BAND_HALF
  const bandEnd = pos + BAND_HALF

  if (bandStart >= 100) {
    return `linear-gradient(90deg, ${textColor}, ${textColor})`
  }
  const n = colors.length
  const parts: string[] = []

  if (bandStart > 0)
    parts.push(`${textColor} 0%`, `${textColor} ${bandStart.toFixed(2)}%`)

  colors.forEach((c, i) => {
    const pct = n === 1 ? pos : bandStart + (i / (n - 1)) * BAND_HALF * 2
    parts.push(`${c} ${pct.toFixed(2)}%`)
  })

  if (bandEnd < 100)
    parts.push(`transparent ${bandEnd.toFixed(2)}%`, `transparent 100%`)

  return `linear-gradient(90deg, ${parts.join(", ")})`
}

function measureWidths(el: HTMLElement, texts: string[]) {
  const ghost = el.cloneNode() as HTMLElement
  Object.assign(ghost.style, {
    position: "absolute",
    visibility: "hidden",
    pointerEvents: "none",
    width: "auto",
    whiteSpace: "nowrap",
  })
  el.parentElement!.appendChild(ghost)
  const widths = texts.map((t) => {
    ghost.textContent = t
    return ghost.getBoundingClientRect().width
  })
  ghost.remove()
  return widths
}

/**
 * Props for {@link DiaTextReveal}.
 */
export interface DiaTextRevealProps extends Omit<
  HTMLMotionProps<"span">,
  "ref" | "children" | "style" | "animate" | "transition" | "color"
> {
  /**
   * Text to reveal. Pass multiple strings to rotate when {@link DiaTextRevealProps.repeat} is `true`.
   */
  text: string | string[]
  /**
   * Colors sampled across the moving gradient band. Defaults to a built-in palette.
   */
  colors?: string[]
  /**
   * CSS color for revealed text after the sweep and for leading/trailing regions during the animation.
   * @defaultValue `"var(--foreground)"`
   */
  textColor?: string
  /**
   * Duration of one sweep pass, in seconds.
   * @defaultValue `1.5`
   */
  duration?: number
  /**
   * Delay before the sweep starts, in seconds.
   * @defaultValue `0`
   */
  delay?: number
  /**
   * When `text` is an array, replay the sweep and advance to the next string after each completion.
   * @defaultValue `false`
   */
  repeat?: boolean
  /**
   * Pause between cycles when {@link DiaTextRevealProps.repeat} is `true`, in seconds.
   * @defaultValue `0.5`
   */
  repeatDelay?: number
  /**
   * If `true`, the animation starts only after the element enters the viewport.
   * @defaultValue `true`
   */
  startOnView?: boolean
  /**
   * Passed to `useInView`: if `true`, in-view detection fires at most once (no replay on scroll-back).
   * @defaultValue `true`
   */
  once?: boolean
  /**
   * Additional class names for the animated `span` (e.g. typography utilities).
   */
  className?: string
  /**
   * When `text` has multiple entries, use the widest string’s width for layout instead of animating width per line.
   * @defaultValue `false`
   */
  fixedWidth?: boolean
}

export function DiaTextReveal({
  text,
  colors = DEFAULT_COLORS,
  textColor = "var(--foreground)",
  duration = 1.5,
  delay = 0,
  repeat = false,
  repeatDelay = 0.5,
  startOnView = true,
  once = true,
  className,
  fixedWidth = false,
  ...props
}: DiaTextRevealProps) {
  const texts = Array.isArray(text) ? text : [text]
  const isMulti = texts.length > 1
  const prefersReducedMotion = useReducedMotion()

  const spanRef = useRef<HTMLSpanElement>(null)
  const opts = { duration, delay, repeat, repeatDelay, texts }
  const optsRef = useRef(opts)
  useEffect(() => {
    optsRef.current = opts
  })

  const indexRef = useRef(0)
  const hasPlayedRef = useRef(false)
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined)
  const stopRef = useRef<(() => void) | null>(null)

  const [activeIndex, setActiveIndex] = useState(0)
  const [measuredWidths, setMeasuredWidths] = useState<number[]>([])

  const sweepPos = useMotionValue(SWEEP_START)

  const backgroundImage = useTransform(sweepPos, (pos) =>
    buildGradient(pos, colors, textColor)
  )

  const isInView = useInView(spanRef, { once, amount: 0.1 })

  useEffect(() => {
    const el = spanRef.current
    if (!el || !isMulti) return
    setMeasuredWidths(measureWidths(el, texts))
  }, [Array.isArray(text) ? text.join("\0") : text])

  useEffect(() => {
    if (prefersReducedMotion) {
      sweepPos.set(SWEEP_END)
      return
    }
    if (startOnView && !isInView) return
    if (once && hasPlayedRef.current) return

    const play = () => {
      const { duration, delay, repeat, repeatDelay, texts } = optsRef.current

      sweepPos.set(SWEEP_START)

      const controls = animate(sweepPos, SWEEP_END, {
        duration,
        delay,
        ease: sweepEase,
        onComplete() {
          hasPlayedRef.current = true
          if (!repeat) return
          timerRef.current = setTimeout(() => {
            const next = (indexRef.current + 1) % texts.length
            indexRef.current = next
            setActiveIndex(next)
            play()
          }, repeatDelay * 1000)
        },
      })

      stopRef.current = () => controls.stop()
    }
    play()

    return () => {
      stopRef.current?.()
      clearTimeout(timerRef.current)
    }
  }, [isInView, startOnView, once, prefersReducedMotion, sweepPos])

  const fixedW =
    isMulti && fixedWidth && measuredWidths.length > 0
      ? Math.max(...measuredWidths)
      : undefined

  const animatedW =
    isMulti && !fixedWidth && measuredWidths[activeIndex] != null
      ? measuredWidths[activeIndex]
      : undefined

  return (
    <motion.span
      ref={spanRef}
      className={cn("align-bottom leading-[100%] text-inherit", className)}
      style={{
        transform: "translateY(-2px)",
        color: "transparent",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        backgroundSize: "100% 100%",
        backgroundImage,
        ...(isMulti && {
          display: "inline-block",
          overflow: "hidden",
          whiteSpace: "nowrap",
          verticalAlign: "text-center",
          ...(fixedW != null && { width: fixedW }),
        }),
      }}
      animate={animatedW != null ? { width: animatedW } : undefined}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      {...props}
    >
      {texts[activeIndex]}
    </motion.span>
  )
}
```

## Usage

```tsx
import { DiaTextReveal } from "@/components/ui/dia-text-reveal"
```

```tsx
<DiaTextReveal text="Magic UI" />
```

```tsx
<h1 className="text-3xl font-semibold">
  Learn to{" "}
  <DiaTextReveal
    repeat
    repeatDelay={1.2}
    text={["build faster", "ship smarter", "scale easier"]}
  />
</h1>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `string \| string[]` | — | Text to display; an array rotates when `repeat` is on |
| `colors` | `string[]` | `["#c679c4", "#fa3d1d", "#ffb005", "#e1e1fe", "#0358f7"]` | Colours in the sweeping band |
| `textColor` | `string` | `var(--foreground)` | Solid colour after the sweep and for leading/trailing regions |
| `duration` | `number` | `1.5` | Sweep duration in seconds |
| `delay` | `number` | `0` | Delay before the sweep, in seconds |
| `repeat` | `boolean` | `false` | Advance to the next string after each cycle |
| `repeatDelay` | `number` | `0.5` | Pause before replaying, in seconds |
| `startOnView` | `boolean` | `true` | Start when the element enters the viewport |
| `once` | `boolean` | `true` | Play only the first time |
| `className` | `string` | — | Classes on the root span |
| `fixedWidth` | `boolean` | `false` | Lock width to the widest string |

## Notes for this project

Defects worth knowing, in order of how much they would hurt:

1. **`background-image` is rebuilt as a string every frame.** `useTransform` produces a new gradient
   string on each tick, so the browser re-parses the gradient and repaints the text box 60 times a
   second. It cannot be composited. On a large hero headline on a mid-range phone this is the
   difference between smooth and janky. A rebuild animates `clip-path` or `mask-position` instead,
   both of which are cheaper.
2. **`el.parentElement!` in `measureWidths`.** The non-null assertion hides a real crash: render the
   component at the root of a portal or fragment with no parent element and the mount effect throws.
3. **The effect dependency array contains an expression.**
   `[Array.isArray(text) ? text.join("\0") : text]` will trip
   `react-hooks/exhaustive-deps` ("complex expression in the dependency array"), which this project
   lints with `eslint-config-next`. Derive the key into a `const` first.
4. **Animating `width` thrashes layout.** Each width step reflows the line. `fixedWidth` avoids it,
   but that means measuring with a cloned ghost element and a forced `getBoundingClientRect()` on
   mount. If we ever need rotating strings, prefer a grid stack (`grid-template-areas: "x"` with all
   strings overlaid) so the container is always the widest child and nothing animates.
5. **Magic numbers baked into typography.** `transform: translateY(-2px)` and `leading-[100%]` are
   hand-tuned to one font at one size. They will misalign on our type scale, and the inline transform
   can produce subpixel-blurred glyphs on some displays.
6. **`transparent` gradient stops.** With `background-clip: text` and `color: transparent`, any
   browser that does not premultiply gradient interpolation will show a dark fringe at the band's
   trailing edge. Modern engines premultiply, so it mostly holds — but it is the kind of thing that
   breaks in one browser and gets noticed by exactly one recruiter.
7. **No `aria-live`, which is correct.** Rotating text should not be announced repeatedly, and it
   isn't. But with `repeat`, the DOM text changes under the user's cursor; if it sits inside a link
   or button, the accessible name changes mid-interaction. Do not put this inside anything
   interactive.
8. **`color: transparent` is the forced-colors trap again.** High Contrast Mode can drop the glyphs
   entirely, and unlike Shiny Text there is no `textColor` fallback painted underneath.

### What to copy into Phase 9

The reveal primitive we build should look like this file's control flow, not its visuals:

```
useReducedMotion() → if reduce: set final state, return
useInView(ref, { once, amount }) → gate start
animate(motionValue, ...) → onComplete → optional advance
effect cleanup → stop() + clearTimeout
opts in a ref → effect does not re-run per render
```

Swap the gradient for a `clip-path` inset or a `mask-image` linear wipe, keep `textColor` inherited,
drop `repeat` for anything a recruiter will read twice.
