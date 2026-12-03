# Typing Animation

- **Category:** text
- **Source:** Magic UI — <https://magicui.design/docs/components/typing-animation>
- **Author:** imanubhardwaj
- **Original date:** 2024-05-22
- **Stored:** 2026-12-03
- **Status:** reference only — **allowed again from 3.2 (2026-12-03)**, which lifted the motion bans.
  Needs a reduced-motion path and SSR text before use.

Typed / deleting character animation for a single string or a list of words. Cursor can be a line,
block or underscore, can blink, and the animation can wait until the element scrolls into view.

## Why it was rejected (2024–3.1)

Until `DESIGN.md` 3.2 this was rejected by 6.6 ("animation on text that the visitor is trying to
read") and 25.14 ("a typing effect"). Both rules were removed on 2026-12-03, so the effect is legal
now. The technical notes below still apply — this component still ignores reduced motion and still
renders an empty string on first paint.

## Why it was in the library

Hero line and section eyebrows are the likely home for this. The useful parts are the phase machine
(`typing` → `pause` → `deleting`) and the `as` prop, which lets the same animation render as `h1`,
`p` or `span` without losing semantics.

## Original installation

```bash
npx shadcn@latest add @magicui/typing-animation
```

## Source code

```tsx
"use client"

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type RefAttributes,
  type RefObject,
} from "react"
import {
  motion,
  useInView,
  type DOMMotionComponents,
  type HTMLMotionProps,
  type MotionProps,
} from "motion/react"

import { cn } from "@/lib/utils"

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
type TypingAnimationMotionComponent = ComponentType<
  Omit<HTMLMotionProps<"span">, "ref"> & RefAttributes<HTMLElement>
>

interface TypingAnimationProps extends Omit<MotionProps, "children"> {
  children?: string
  words?: string[]
  className?: string
  duration?: number
  typeSpeed?: number
  deleteSpeed?: number
  delay?: number
  pauseDelay?: number
  loop?: boolean
  as?: MotionElementType
  startOnView?: boolean
  showCursor?: boolean
  blinkCursor?: boolean
  cursorStyle?: "line" | "block" | "underscore"
}

export function TypingAnimation({
  children,
  words,
  className,
  duration = 100,
  typeSpeed,
  deleteSpeed,
  delay = 0,
  pauseDelay = 1000,
  loop = false,
  as: Component = "span",
  startOnView = true,
  showCursor = true,
  blinkCursor = true,
  cursorStyle = "line",
  ...props
}: TypingAnimationProps) {
  const MotionComponent = motionElements[
    Component
  ] as TypingAnimationMotionComponent

  const [displayedText, setDisplayedText] = useState<string>("")
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentCharIndex, setCurrentCharIndex] = useState(0)
  const [phase, setPhase] = useState<"typing" | "pause" | "deleting">("typing")
  const elementRef = useRef<HTMLElement | null>(null)
  const isInView = useInView(elementRef as RefObject<Element>, {
    amount: 0.3,
    once: true,
  })

  const wordsToAnimate = useMemo(
    () => words ?? (children ? [children] : []),
    [words, children]
  )
  const hasMultipleWords = wordsToAnimate.length > 1

  const typingSpeed = typeSpeed ?? duration
  const deletingSpeed = deleteSpeed ?? typingSpeed / 2

  const shouldStart = startOnView ? isInView : true
  const animationSourceKey = useMemo(
    () => (words ? words.join("\u0000") : (children ?? "")),
    [words, children]
  )

  const [prevSourceKey, setPrevSourceKey] = useState(animationSourceKey)
  if (prevSourceKey !== animationSourceKey) {
    setPrevSourceKey(animationSourceKey)
    setDisplayedText("")
    setCurrentWordIndex(0)
    setCurrentCharIndex(0)
    setPhase("typing")
  }

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | null = null

    if (shouldStart && wordsToAnimate.length > 0) {
      const timeoutDelay =
        delay > 0 && displayedText === ""
          ? delay
          : phase === "typing"
            ? typingSpeed
            : phase === "deleting"
              ? deletingSpeed
              : pauseDelay

      timeout = setTimeout(() => {
        const currentWord = wordsToAnimate[currentWordIndex] || ""
        const graphemes = Array.from(currentWord)

        switch (phase) {
          case "typing":
            if (currentCharIndex < graphemes.length) {
              setDisplayedText(
                graphemes.slice(0, currentCharIndex + 1).join("")
              )
              setCurrentCharIndex(currentCharIndex + 1)
            } else {
              if (hasMultipleWords || loop) {
                const isLastWord =
                  currentWordIndex === wordsToAnimate.length - 1
                if (!isLastWord || loop) {
                  setPhase("pause")
                }
              }
            }
            break

          case "pause":
            setPhase("deleting")
            break

          case "deleting":
            if (currentCharIndex > 0) {
              setDisplayedText(
                graphemes.slice(0, currentCharIndex - 1).join("")
              )
              setCurrentCharIndex(currentCharIndex - 1)
            } else {
              const nextIndex = (currentWordIndex + 1) % wordsToAnimate.length
              setCurrentWordIndex(nextIndex)
              setPhase("typing")
            }
            break
        }
      }, timeoutDelay)
    }

    return () => {
      if (timeout !== null) {
        clearTimeout(timeout)
      }
    }
  }, [
    shouldStart,
    phase,
    currentCharIndex,
    currentWordIndex,
    displayedText,
    wordsToAnimate,
    hasMultipleWords,
    loop,
    typingSpeed,
    deletingSpeed,
    pauseDelay,
    delay,
  ])

  const currentWordGraphemes = Array.from(
    wordsToAnimate[currentWordIndex] || ""
  )
  const isComplete =
    !loop &&
    currentWordIndex === wordsToAnimate.length - 1 &&
    currentCharIndex >= currentWordGraphemes.length &&
    phase !== "deleting"

  const shouldShowCursor =
    showCursor &&
    !isComplete &&
    (hasMultipleWords || loop || currentCharIndex < currentWordGraphemes.length)

  const getCursorChar = () => {
    switch (cursorStyle) {
      case "block":
        return "▌"
      case "underscore":
        return "_"
      case "line":
      default:
        return "|"
    }
  }

  return (
    <MotionComponent
      ref={elementRef}
      className={cn(
        "leading-20 tracking-[-0.02em]",
        Component === "span" && "inline-block",
        className
      )}
      {...props}
    >
      {displayedText}
      {shouldShowCursor && (
        <span
          className={cn("inline-block", blinkCursor && "animate-blink-cursor")}
        >
          {getCursorChar()}
        </span>
      )}
    </MotionComponent>
  )
}
```

## Usage

```tsx
import { TypingAnimation } from "@/components/ui/typing-animation"
```

```tsx
<TypingAnimation>Hello World! 👋</TypingAnimation>
```

```tsx
<TypingAnimation words={["Data Analyst", "Business Analyst", "MIS Analyst"]} loop />
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `string` | `-` | Single string to animate |
| `words` | `string[]` | `-` | Array of strings to type and delete in sequence |
| `className` | `string` | `-` | Class applied to the component |
| `duration` | `number` | `100` | Duration for each character (ms) |
| `typeSpeed` | `number` | `100` | Speed of typing (ms per character) |
| `deleteSpeed` | `number` | `50` | Speed of deleting (ms per character) |
| `delay` | `number` | `0` | Delay before the animation starts (ms) |
| `pauseDelay` | `number` | `1000` | Pause between words (ms) |
| `loop` | `boolean` | `false` | Whether to loop the animation |
| `as` | `"article" \| "div" \| "h1"…"h6" \| "li" \| "p" \| "section" \| "span"` | `"span"` | Element to render as |
| `startOnView` | `boolean` | `true` | Start when the element scrolls into view |
| `showCursor` | `boolean` | `true` | Show the typing cursor |
| `blinkCursor` | `boolean` | `true` | Blink the cursor |
| `cursorStyle` | `"line" \| "block" \| "underscore"` | `"line"` | Cursor shape |

## Notes for this project

Dependencies: none new. `motion` (v14) is installed and `motion/react` is the correct entry point;
`cn` exists at `src/lib/utils.ts`. The only missing piece is the cursor keyframe.

Things that must change before it could ship here:

1. **Reduced motion.** The snippet ignores `prefers-reduced-motion`. `globals.css` already has a
   reduced-motion block at the end; a rebuilt version must render the final string immediately and
   hide the cursor under `reduce`.
2. **Cursor keyframe.** `animate-blink-cursor` does not exist in this project. It would need a
   `--animate-blink-cursor` theme token plus `@keyframes` in `globals.css`, matching how
   `--animate-signal` is defined, and a line in the reduced-motion block.
3. **Hard-coded type.** `leading-20 tracking-[-0.02em]` is baked into the component. A rebuild takes
   type from the `DESIGN.md` heading/body scales instead, so the animation does not fight the page
   rhythm.
4. **Hydration.** First paint renders an empty string, so the server HTML has no text. If this is
   used in the hero, the headline must still be present for SEO and no-JS: render the full text in
   the markup and treat the animation as an enhancement.
5. **Use case fit.** `words=[...]` with `loop` on job titles ("Data Analyst" → "Business Analyst")
   reads as a gimmick on a recruiter-facing page. That is moot now: `DESIGN.md` 6.6 rules out
   animation on text the visitor is reading, and 25.14 names "a typing effect" explicitly. The file
   is kept only as a record of the phase machine.
