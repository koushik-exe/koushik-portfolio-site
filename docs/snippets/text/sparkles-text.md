# Sparkles Text

- **Category:** text
- **Source:** Magic UI — <https://magicui.design/docs/components/sparkles-text>
- **Author:** Draxx0 (credit: [@simonlejeune](https://www.simlej.dev/))
- **Original date:** 2024-05-30
- **Stored:** 2026-12-03
- **Status:** reference only — **allowed from 3.3 (2026-12-03)**. Neon decoration and looping are
  legal now. Fix the missing React import before use.

Random four-point stars continuously twinkle at random positions over the text.

## Why it was rejected (before 3.3)

1. **Section 1.3:** "Autoplaying or looping motion." Removed in 3.2.
2. **Section 1.3:** "Neon colors, glow effects." Removed in 3.3.
3. **Section 1.3:** "Dashboards used as decoration" — a judgement call now, not a rule.
4. **It does not compile.** The file imports `useEffect, useState, type CSSProperties,
   type ReactElement` but then uses `React.FC` and `React.ReactNode`. With no `React` import and no
   `allowUmdGlobalAccess`, that is `TS2503: Cannot find namespace 'React'` — the same defect as
   `AnimatedGradientText`. This is the only real blocker.

## Original installation

```bash
npx shadcn@latest add @magicui/sparkles-text
```

## Source code

```tsx
"use client"

import {
  useEffect,
  useState,
  type CSSProperties,
  type ReactElement,
} from "react"
import { motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

interface Sparkle {
  id: string
  x: string
  y: string
  color: string
  delay: number
  scale: number
  lifespan: number
}

const Sparkle: React.FC<Sparkle> = ({ id, x, y, color, delay, scale }) => {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.svg
      key={id}
      className="pointer-events-none absolute z-20"
      initial={{ opacity: 0, left: x, top: y }}
      animate={
        prefersReducedMotion
          ? { opacity: 1, scale, rotate: 120 }
          : {
              opacity: [0, 1, 0],
              scale: [0, scale, 0],
              rotate: [75, 120, 150],
            }
      }
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.8, repeat: Infinity, delay }
      }
      width="21"
      height="21"
      viewBox="0 0 21 21"
    >
      <path
        d="M9.82531 0.843845C10.0553 0.215178 10.9446 0.215178 11.1746 0.843845L11.8618 2.72026C12.4006 4.19229 12.3916 6.39157 13.5 7.5C14.6084 8.60843 16.8077 8.59935 18.2797 9.13822L20.1561 9.82534C20.7858 10.0553 20.7858 10.9447 20.1561 11.1747L18.2797 11.8618C16.8077 12.4007 14.6084 12.3916 13.5 13.5C12.3916 14.6084 12.4006 16.8077 11.8618 18.2798L11.1746 20.1562C10.9446 20.7858 10.0553 20.7858 9.82531 20.1562L9.13819 18.2798C8.59932 16.8077 8.60843 14.6084 7.5 13.5C6.39157 12.3916 4.19225 12.4007 2.72023 11.8618L0.843814 11.1747C0.215148 10.9447 0.215148 10.0553 0.843814 9.82534L2.72023 9.13822C4.19225 8.59935 6.39157 8.60843 7.5 7.5C8.60843 6.39157 8.59932 4.19229 9.13819 2.72026L9.82531 0.843845Z"
        fill={color}
      />
    </motion.svg>
  )
}

interface SparklesTextProps {
  /**
   * @default <div />
   * @type ReactElement
   * @description
   * The component to be rendered as the text
   * */
  as?: ReactElement

  /**
   * @default ""
   * @type string
   * @description
   * The className of the text
   */
  className?: string

  /**
   * @required
   * @type ReactNode
   * @description
   * The content to be displayed
   * */
  children: React.ReactNode

  /**
   * @default 10
   * @type number
   * @description
   * The count of sparkles
   * */
  sparklesCount?: number

  /**
   * @default "{first: '#9E7AFF', second: '#FE8BBB'}"
   * @type string
   * @description
   * The colors of the sparkles
   * */
  colors?: {
    first: string
    second: string
  }
}

export const SparklesText: React.FC<SparklesTextProps> = ({
  children,
  colors = { first: "#9E7AFF", second: "#FE8BBB" },
  className,
  sparklesCount = 10,
  ...props
}) => {
  const [sparkles, setSparkles] = useState<Sparkle[]>([])
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const generateStar = (): Sparkle => {
      const starX = `${Math.random() * 100}%`
      const starY = `${Math.random() * 100}%`
      const color = Math.random() > 0.5 ? colors.first : colors.second
      const delay = Math.random() * 2
      const scale = Math.random() * 1 + 0.3
      const lifespan = Math.random() * 10 + 5
      const id = `${starX}-${starY}-${Date.now()}`
      return { id, x: starX, y: starY, color, delay, scale, lifespan }
    }

    const initializeStars = () => {
      const newSparkles = Array.from({ length: sparklesCount }, generateStar)
      setSparkles(newSparkles)
    }

    const updateStars = () => {
      setSparkles((currentSparkles) =>
        currentSparkles.map((star) => {
          if (star.lifespan <= 0) {
            return generateStar()
          } else {
            return { ...star, lifespan: star.lifespan - 0.1 }
          }
        })
      )
    }

    initializeStars()
    if (prefersReducedMotion) return

    const interval = setInterval(updateStars, 100)

    return () => clearInterval(interval)
  }, [colors.first, colors.second, sparklesCount, prefersReducedMotion])

  return (
    <div
      className={cn("text-6xl font-bold", className)}
      {...props}
      style={
        {
          "--sparkles-first-color": `${colors.first}`,
          "--sparkles-second-color": `${colors.second}`,
        } as CSSProperties
      }
    >
      <span className="relative inline-block">
        {sparkles.map((sparkle) => (
          <Sparkle key={sparkle.id} {...sparkle} />
        ))}
        <strong>{children}</strong>
      </span>
    </div>
  )
}
```

## Usage

```tsx
import { SparklesText } from "@/components/ui/sparkles-text"
```

```tsx
<SparklesText>Sparkles Text</SparklesText>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `string` | `-` | Content |
| `className` | `string` | `-` | Classes on the wrapper |
| `sparklesCount` | `number` | `10` | Number of stars |
| `colors` | `object` | `{first: "#9E7AFF", second: "#FE8BBB"}` | Star colours |

## Notes for this project

1. **Dead CSS variables.** It sets `--sparkles-first-color` and `--sparkles-second-color` on the
   wrapper, but nothing reads them — the SVG gets `color` as a prop. Copy-paste residue from a
   version that styled the stars in CSS.
2. **10 React re-renders per second.** `setInterval(…, 100)` calls `setSparkles` with a new array and
   new objects every tick, re-rendering the whole star list. Each star also calls
   `useReducedMotion()`, so that is eleven subscriptions for a decoration.
3. **Reduced motion makes it worse, not better.** Under `reduce` it still generates ten stars and
   renders them at `opacity: 1, scale, rotate: 120` — ten frozen sparkles permanently stuck over the
   text. The honest reduced-motion behaviour is to render nothing.
4. **`Math.random()` on mount means no two loads are alike.** Any Playwright visual regression test
   on a page containing this will fail intermittently. Another reason not to ship it.
5. **`interface Sparkle` and `const Sparkle`** share a name (type space vs value space). Legal
   TypeScript, confusing to read.
6. **`lifespan` never affects rendering** — it is generated, decremented, and used only to decide when
   to respawn. The prop is passed to the component and ignored.
7. **`<strong>` is hard-coded around the children**, so the text is bold semantically whatever the
   surrounding heading already is.

Nothing worth borrowing. If emphasis is needed, the design system's tools are a mono label, an accent
on a single word, or a hairline — not stars.
