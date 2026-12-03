# Number Ticker

- **Category:** text
- **Source:** Magic UI — <https://magicui.design/docs/components/number-ticker>
- **Author:** dillionverma
- **Original date:** 2023-11-18
- **Stored:** 2026-12-03
- **Status:** reference only — **allowed from 3.2 (2026-12-03)**, including on `/`. Fix the `0` in
  the server HTML and add the reduced-motion path first.

Counts a number up (or down) to a target when it scrolls into view, using a Motion spring and
`Intl.NumberFormat`.

## Where it is and is not allowed

Until 3.2 this was forbidden on `/` (25.12 and 25.14: "no count-up"). Those rules were removed on
2026-12-03, so a count-up is allowed on any page now. What remains from 6.5:

- The number must be **real** — from `PROFILE.md` or a real analysis. Never decorative.
- Under reduced motion it must show the final value with no counting.
- The final value must be in the HTML, not only in the DOM after animation (see note 2).

## Why it is in the library

This is the one snippet so far that maps onto something `DESIGN.md` already asks for: section 13.5
**Metrics** describes a row of mono numbers at 32–48px divided by hairlines. A count-up is a
plausible entrance for that row. It is also the only one with a real technical trap worth studying
(see note 2).

Read section 13.5 before using it. Two constraints come with it:

- **Only real figures from `PROFILE.md` or a real analysis. Never decorative numbers.** The Airtel
  call volume (30 to 100+ calls per day) is the only figure on the resume today.
- Metrics are **mono**, with a mono label below, in a row divided by hairlines — no icons, no cards,
  no arrows implying growth. The snippet's own styling (`tracking-wider`, black/white) does not
  match that; a rebuild takes type from the token scale.

## Original installation

```bash
npx shadcn@latest add @magicui/number-ticker
```

## Source code

```tsx
"use client"

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react"
import { useInView, useMotionValue, useSpring } from "motion/react"

import { cn } from "@/lib/utils"

interface NumberTickerProps extends ComponentPropsWithoutRef<"span"> {
  value: number
  startValue?: number
  direction?: "up" | "down"
  delay?: number
  decimalPlaces?: number
}

export function NumberTicker({
  value,
  startValue = 0,
  direction = "up",
  delay = 0,
  className,
  decimalPlaces = 0,
  ...props
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const motionValue = useMotionValue(direction === "down" ? value : startValue)
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
  })
  const isInView = useInView(ref, { once: true, margin: "0px" })

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null

    if (isInView) {
      timer = setTimeout(() => {
        motionValue.set(direction === "down" ? startValue : value)
      }, delay * 1000)
    }

    return () => {
      if (timer !== null) {
        clearTimeout(timer)
      }
    }
  }, [motionValue, isInView, delay, value, direction, startValue])

  useEffect(
    () =>
      springValue.on("change", (latest) => {
        if (ref.current) {
          ref.current.textContent = Intl.NumberFormat("en-US", {
            minimumFractionDigits: decimalPlaces,
            maximumFractionDigits: decimalPlaces,
          }).format(Number(latest.toFixed(decimalPlaces)))
        }
      }),
    [springValue, decimalPlaces]
  )

  return (
    <span
      ref={ref}
      className={cn(
        "inline-block tracking-wider text-black tabular-nums dark:text-white",
        className
      )}
      {...props}
    >
      {startValue}
    </span>
  )
}
```

## Usage

```tsx
import { NumberTicker } from "@/components/ui/number-ticker"
```

```tsx
<NumberTicker value={100} />
```

```tsx
<NumberTicker value={100} decimalPlaces={1} delay={0.2} />
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | `0` | The value to count to |
| `direction` | `"up" \| "down"` | `"up"` | Count up from `startValue`, or down from `value` to `startValue` |
| `delay` | `number` | `0` | Delay before counting, **in seconds** |
| `decimalPlaces` | `number` | `0` | Decimal places to display |
| `startValue` | `number` | `0` | Value to start from |

## Notes for this project

Dependencies: none new. `motion` v14, `motion/react`, `cn` all present.

1. **Hard-coded colour and tracking.** `text-black dark:text-white` bypasses the theme entirely, and
   `tracking-wider` fights the mono type scale. A rebuild drops both and inherits from the metric
   component. `tabular-nums` is the one class worth keeping — it stops the row from jittering as
   digits change width.
2. **The server HTML shows `{startValue}`, i.e. `0`.** This is the big one. Without JS, and for
   crawlers that read the initial markup, the metric reads "0". `DESIGN.md` section 5 says content
   must be readable before any script runs. A rebuild has to render the final formatted value in the
   markup and animate *from* it only when JS and motion are available.
3. **No `prefers-reduced-motion` handling.** Under `reduce` the number should appear at its final
   value with no spring at all.
4. **A new `Intl.NumberFormat` every animation frame.** The formatter is constructed inside the
   `change` handler, so it allocates on every tick. Memoize one formatter per `decimalPlaces` value
   (or hoist a module-level cache). Small, but it is called 60 times a second.
5. **Imperative `textContent` writes.** The spring writes into the DOM directly instead of through
   React. It works, but if `value` changes after mount the rendered output can desync from the prop.
   A rebuild can use `useMotionValueEvent` + state, or keep the imperative write but key the
   component on `value`.
6. **`delay` is in seconds here** while `TypingAnimation` and `TextAnimate` use milliseconds. Do not
   carry the unit across snippets.
7. **`direction="down"` is named backwards** — it starts at `value` and counts *down to* `startValue`.
   Confusing to read; not worth copying.
8. **Spring tail.** `damping: 60, stiffness: 100` settles slowly, so the last digits keep nudging for
   a while. Fine for a big number, irritating in a dense row. A rebuild should shorten it or use a
   tween.

### Honest fit

A count-up on a portfolio reads as decoration unless the number is doing real work. We have exactly
one real figure today (Airtel call volume), and `DESIGN.md` 25.12/25.14 already decided against a
count-up on the home page — so this file is documentation, not a plan. If an inner page ever gets a
metrics row, the count-up is the *last* thing added, never the reason for the section, and it must
not invent a second number to keep the row symmetrical.
