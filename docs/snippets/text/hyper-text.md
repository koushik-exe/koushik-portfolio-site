# Hyper Text

- **Category:** text
- **Source:** Magic UI — <https://magicui.design/docs/components/hyper-text>
- **Author:** SwayambhuPrasad
- **Original date:** 2024-08-03
- **Stored:** 2026-12-03
- **Status:** reference only — **allowed from 3.2 (2026-12-03)**. The effect is legal; the copy and
  accessibility defects below still need fixing.

Scrambles letters into random characters, then resolves them left to right into the real text. Runs
on hover, or on scroll into view.

## Why it was rejected (before 3.2)

The motion ban that used to cover this is gone. What remains are real defects, not policy:

1. **It uppercases your copy.** `letter.toUpperCase()` on every glyph, so the rendered text is not
   the text you wrote. That is a content bug now, not a style rule.
2. **The accessible text is gibberish during the animation.** There is no `sr-only` copy and no
   `aria-hidden` on the scrambling spans, so a screen reader reading mid-animation gets random
   letters. `SpinningText` and `Text3DFlip` both handle this; this one does not.
3. **No `prefers-reduced-motion` handling**, and `animateOnHover` is `true` by default, so every
   hover triggers it even for users who asked for no motion. That is a 3.2 requirement now.
4. **`AnimatePresence` does nothing here.** The children are keyed by index and never mount or
   unmount, and there are no `exit` props, so the wrapper is pure overhead.

## Original installation

```bash
npx shadcn@latest add @magicui/hyper-text
```

## Source code

```tsx
"use client"

import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type RefAttributes,
} from "react"
import {
  AnimatePresence,
  motion,
  type DOMMotionComponents,
  type HTMLMotionProps,
  type MotionProps,
} from "motion/react"

import { cn } from "@/lib/utils"

type CharacterSet = string[] | readonly string[]

const motionElements = {
  article: motion.article,
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  h5: motion.h5,
  h6: motion.h6,
  li: motion.li,
  p: motion.p,
  section: motion.section,
  span: motion.span,
} as const

type MotionElementType = Extract<
  keyof DOMMotionComponents,
  keyof typeof motionElements
>
type HyperTextMotionComponent = ComponentType<
  Omit<HTMLMotionProps<"div">, "ref"> & RefAttributes<HTMLElement>
>

interface HyperTextProps extends Omit<MotionProps, "children"> {
  /** The text content to be animated */
  children: string
  /** Optional className for styling */
  className?: string
  /** Duration of the animation in milliseconds */
  duration?: number
  /** Delay before animation starts in milliseconds */
  delay?: number
  /** Component to render as - defaults to div */
  as?: MotionElementType
  /** Whether to start animation when element comes into view */
  startOnView?: boolean
  /** Whether to trigger animation on hover */
  animateOnHover?: boolean
  /** Custom character set for scramble effect. Defaults to uppercase alphabet */
  characterSet?: CharacterSet
}

const DEFAULT_CHARACTER_SET = Object.freeze(
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")
) as readonly string[]

const getRandomInt = (max: number): number => Math.floor(Math.random() * max)

export function HyperText({
  children,
  className,
  duration = 800,
  delay = 0,
  as: Component = "div",
  startOnView = false,
  animateOnHover = true,
  characterSet = DEFAULT_CHARACTER_SET,
  ...props
}: HyperTextProps) {
  const MotionComponent = motionElements[Component] as HyperTextMotionComponent

  const [displayText, setDisplayText] = useState<string[]>(() =>
    children.split("")
  )
  const [isAnimating, setIsAnimating] = useState(false)
  const iterationCount = useRef(0)
  const elementRef = useRef<HTMLElement | null>(null)

  const handleAnimationTrigger = () => {
    if (animateOnHover && !isAnimating) {
      iterationCount.current = 0
      setIsAnimating(true)
    }
  }

  // Handle animation start based on view or delay
  useEffect(() => {
    if (!startOnView) {
      const startTimeout = setTimeout(() => {
        setIsAnimating(true)
      }, delay)
      return () => clearTimeout(startTimeout)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsAnimating(true)
          }, delay)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: "-30% 0px -30% 0px" }
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => observer.disconnect()
  }, [delay, startOnView])

  // Handle scramble animation
  useEffect(() => {
    let animationFrameId: number | null = null

    if (isAnimating) {
      const maxIterations = children.length
      const startTime = performance.now()

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)

        iterationCount.current = progress * maxIterations

        setDisplayText((currentText) =>
          currentText.map((letter, index) =>
            letter === " "
              ? letter
              : index <= iterationCount.current
                ? children[index]
                : characterSet[getRandomInt(characterSet.length)]
          )
        )

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(animate)
        } else {
          setIsAnimating(false)
        }
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    return () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [children, duration, isAnimating, characterSet])

  return (
    <MotionComponent
      ref={elementRef}
      className={cn("overflow-hidden py-2 text-4xl font-bold", className)}
      onMouseEnter={handleAnimationTrigger}
      {...props}
    >
      <AnimatePresence>
        {displayText.map((letter, index) => (
          <motion.span
            key={index}
            className={cn("font-mono", letter === " " ? "w-3" : "")}
          >
            {letter.toUpperCase()}
          </motion.span>
        ))}
      </AnimatePresence>
    </MotionComponent>
  )
}
```

## Usage

```tsx
import { HyperText } from "@/components/ui/hyper-text"
```

```tsx
<HyperText>Hover me</HyperText>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `string` | `-` | Text content |
| `className` | `string` | `-` | Classes on the component |
| `duration` | `number` | `800` | Total animation length in ms |
| `delay` | `number` | `0` | Delay before start, in ms |
| `as` | element name | `"div"` | Element to render as |
| `startOnView` | `boolean` | `false` | Start when scrolled into view |
| `animateOnHover` | `boolean` | `true` | Trigger on hover |
| `characterSet` | `string[]` | `A–Z` | Characters used while scrambling |

## Notes for this project

1. **`duration` is for the whole string, not per character.** A long headline finishes scrambling
   faster than a short one, because `progress * children.length` is compared per index. At 800ms and
   40 characters that is 20ms per letter — a blur, not a reveal.
2. **It re-renders React at 60fps.** Every animation frame calls `setDisplayText` and maps the whole
   string. Fine for "Hover me", wasteful for a sentence, and it fights Lenis-driven scroll work.
3. **There is a visible backwards jump on the first frame.** The initial state is the real text, then
   frame one replaces everything except the first character with random glyphs — so the line un-reads
   itself before resolving. Starting from the scrambled state avoids it.
4. **Per-letter `font-mono` changes the typeface and the rhythm** while `text-4xl font-bold` is baked
   into the component, so it cannot inherit our heading scale.
5. **The in-view path leaks a timer.** The `setTimeout` inside the `IntersectionObserver` callback is
   never cleared on unmount; only the observer is disconnected. This is exactly what `useInView` from
   motion exists to avoid.
6. **`w-3` on a space** is a fixed guess at the space width. It will be wrong at any other font size.

Nothing here is worth borrowing. If a "loading" text state is ever needed for real work (a SQL query
running in a demo), a static skeleton is more honest than a scramble.
