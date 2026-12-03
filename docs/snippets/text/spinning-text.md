# Spinning Text

- **Category:** text
- **Source:** Magic UI — <https://magicui.design/docs/components/spinning-text>
- **Author:** aayushbharti
- **Original date:** 2025-02-09
- **Stored:** 2026-12-03
- **Status:** reference only — **allowed from 3.2 (2026-12-03)**. The rotation is legal now; the
  zero-height container and render-phase throw below still need fixing. The `sr-only` + `aria-hidden`
  pattern is worth copying.

Letters are placed around a circle and the whole ring rotates forever. Common as a badge or a
"learn more" seal.

## Why it was rejected (before 3.2)

1. **Section 1.3 banned "autoplaying or looping motion".** Removed on 2026-12-03, so `repeat:
   Infinity` is allowed now.
2. **Section 1.3:** "Giant decorative type." Still a fair criticism — the letters are sideways for
   most of the cycle, so it is decoration first and reading second — but that is a judgement call for
   the page now, not a ban.

## Original installation

```bash
npx shadcn@latest add @magicui/spinning-text
```

## Source code

```tsx
"use client"

import React, { type ComponentPropsWithoutRef } from "react"
import {
  motion,
  MotionConfig,
  type Transition,
  type Variants,
} from "motion/react"

import { cn } from "@/lib/utils"

interface SpinningTextProps extends ComponentPropsWithoutRef<"div"> {
  children: string | string[]
  duration?: number
  reverse?: boolean
  radius?: number
  transition?: Transition
  variants?: {
    container?: Variants
    item?: Variants
  }
}

const BASE_TRANSITION: Transition = {
  repeat: Infinity,
  ease: "linear",
}

const BASE_ITEM_VARIANTS: Variants = {
  hidden: {
    opacity: 1,
  },
  visible: {
    opacity: 1,
  },
}

export function SpinningText({
  children,
  duration = 10,
  reverse = false,
  radius = 5,
  transition,
  variants,
  className,
  style,
}: SpinningTextProps) {
  if (typeof children !== "string" && !Array.isArray(children)) {
    throw new Error("children must be a string or an array of strings")
  }

  if (Array.isArray(children)) {
    // Validate all elements are strings
    if (!children.every((child) => typeof child === "string")) {
      throw new Error("all elements in children array must be strings")
    }
    children = children.join("")
  }

  const letters = children.split("")
  letters.push(" ")

  const finalTransition: Transition = {
    ...BASE_TRANSITION,
    ...transition,
    duration: (transition as { duration?: number })?.duration ?? duration,
  }

  const containerVariants: Variants = {
    visible: { rotate: reverse ? -360 : 360 },
    ...variants?.container,
  }

  const itemVariants: Variants = {
    ...BASE_ITEM_VARIANTS,
    ...variants?.item,
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={cn("relative", className)}
        style={{
          ...style,
        }}
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        transition={finalTransition}
      >
        {letters.map((letter, index) => (
          <motion.span
            aria-hidden="true"
            key={`${index}-${letter}`}
            variants={itemVariants}
            className="absolute top-1/2 left-1/2 inline-block"
            style={
              {
                "--index": index,
                "--total": letters.length,
                "--radius": radius,
                transform: `
                    translate(-50%, -50%)
                    rotate(calc(360deg / var(--total) * var(--index)))
                    translateY(calc(var(--radius, 5) * -1ch))
                  `,
                transformOrigin: "center",
              } as React.CSSProperties
            }
          >
            {letter}
          </motion.span>
        ))}
        <span className="sr-only">{children}</span>
      </motion.div>
    </MotionConfig>
  )
}
```

## Usage

```tsx
import { SpinningText } from "@/components/ui/spinning-text"
```

```tsx
<SpinningText>learn more • earn more • grow more •</SpinningText>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `string \| string[]` | — | Text to arrange in a circle |
| `style` | `CSSProperties` | `{}` | Styles for the container |
| `duration` | `number` | `10` | Seconds per full rotation |
| `className` | `string` | — | Classes for the container |
| `reverse` | `boolean` | `false` | Rotate counter-clockwise |
| `radius` | `number` | `5` | Ring radius, **in `ch` units** |
| `transition` | `Transition` | — | Overrides the base transition |
| `variants` | `object` | — | Container and item variants |

## Notes for this project

1. **The container collapses to zero height.** Every letter is `absolute` and the root is only
   `relative`, so the element occupies no space unless the caller passes a width and height through
   `className`/`style`. In flow it silently overlaps whatever comes next.
2. **`radius` is in `ch`, not pixels.** `calc(var(--radius, 5) * -1ch)` — so `radius={5}` is a
   5-character-wide ring. The prop name suggests px. At a different font size the ring changes size
   with the type, which is arguably right, but nothing documents it.
3. **It throws during render.** `throw new Error(...)` in the component body with no error boundary
   crashes the whole route in production. The type system can enforce this; runtime throws belong in
   development assertions, not a UI component.
4. **`letters.push(" ")`** appends a space to the ring every time, so the accessible `sr-only` text
   and the visible ring differ by one character. Cosmetic, but it means the visual and the accessible
   name are not the same string.
5. **`MotionConfig reducedMotion="user"`** is present and correct — under `reduce` the ring stops and
   the letters sit still. That is the best possible outcome for this component and the reason it is
   worth reading at all.
6. **`aria-hidden="true"` on every letter plus an `sr-only` copy** is the correct pattern for split
   text: sighted users get the ring, screen readers get one clean string. Compare `TextAnimate`, which
   splits without `aria-hidden` on the segments.

### If a circular badge is ever wanted

A static SVG text-on-path ring, no rotation, no JS. It reads at a glance, prints, and works with JS
off. The interesting content (a status line, "open to work") belongs in normal type, not bent around
a circle.
