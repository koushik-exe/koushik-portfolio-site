# Text 3D Flip

- **Category:** text
- **Source:** Magic UI — <https://magicui.design/docs/components/text-3d-flip>
- **Author:** aayushbharti
- **Original date:** 2026-04-05
- **Stored:** 2026-12-03
- **Status:** reference only — **allowed from 3.2 (2026-12-03)**: tilt is motion now, not a banned
  visual. The file still does not parse (see note 1) and the a11y fix still applies.

Each letter is a two-faced box; on hover the boxes rotate in 3D, one after another, revealing the
same character on the back face.

## Why it was rejected (before 3.2)

1. **Section 1.3 banned "3D scenes, tilt effects, parallax, floating objects".** Tilt and parallax
   were removed from that line on 2026-12-03 and are governed by section 6 now. A 3D *scene* is still
   banned; a per-letter flip is a tilt.
2. **Hover-only.** There is no focus or touch equivalent, so on a phone nothing happens at all. Under
   3.2 that is a correctness gap, not a taste objection.
3. **The file does not parse.** The last line is `export Text3DFlip` — missing `default` (or a
   `{ }` list). That is a syntax error, not a style choice.

## What is worth stealing

Two helpers, which are better than anything else collected:

- **`splitIntoCharacters`** uses `Intl.Segmenter` with `granularity: "grapheme"`, falling back to
  `Array.from`. That is the correct way to split text for per-character effects: emoji, flags,
  accented letters and combining marks stay whole. `TextAnimate` uses `split("")` and breaks emoji;
  `SpinningText` does the same. If we ever animate per character, this is the function to copy.
- **`extractTextFromChildren`** walks a React node tree and pulls the plain string out, so
  `<Text3DFlip>Stay <em>hungry</em></Text3DFlip>` still splits correctly. It also handles arrays and
  numbers.

Both are ~20 lines, dependency-free, and belong in `src/lib/text.ts` if the need arises.

## Original installation

```bash
npx shadcn@latest add @magicui/text-3d-flip
```

## Source code

```tsx
"use client"

import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  type ElementType,
} from "react"
import {
  useAnimate,
  type AnimationOptions,
  type ValueAnimationTransition,
} from "motion/react"

import { cn } from "@/lib/utils"

const HAS_SEGMENTER = typeof Intl !== "undefined" && "Segmenter" in Intl

const splitIntoCharacters = (text: string): string[] => {
  if (HAS_SEGMENTER) {
    const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" })
    return Array.from(segmenter.segment(text), ({ segment }) => segment)
  }
  return Array.from(text)
}

const extractTextFromChildren = (children: React.ReactNode): string => {
  if (children == null) return ""
  if (typeof children === "string") return children
  if (typeof children === "number") return String(children)

  if (Array.isArray(children)) {
    return children.map(extractTextFromChildren).join("")
  }

  if (React.isValidElement(children)) {
    const props = children.props as Record<string, unknown>
    const childText = props.children as React.ReactNode
    if (childText != null) {
      return extractTextFromChildren(childText)
    }
  }

  return ""
}

const ROTATION_MAP = {
  top: "rotateX(90deg)",
  right: "rotateY(90deg)",
  bottom: "rotateX(-90deg)",
  left: "rotateY(-90deg)",
} as const

const DEFAULT_TRANSITION: ValueAnimationTransition = {
  type: "spring",
  damping: 30,
  stiffness: 300,
}

interface Text3DFlipProps {
  children: React.ReactNode
  as?: ElementType
  className?: string
  textClassName?: string
  flipTextClassName?: string
  staggerDuration?: number
  staggerFrom?: "first" | "last" | "center" | number | "random"
  transition?: ValueAnimationTransition | AnimationOptions
  rotateDirection?: "top" | "right" | "bottom" | "left"
}

const Text3DFlip = ({
  children,
  as: ElementTag = "p",
  className,
  textClassName,
  flipTextClassName,
  staggerDuration = 0.05,
  staggerFrom = "first",
  transition = DEFAULT_TRANSITION,
  rotateDirection = "right",
  ...props
}: Text3DFlipProps) => {
  const isAnimatingRef = useRef(false)
  const isMountedRef = useRef(false)
  const [scope, animate] = useAnimate()

  const rotationTransform = ROTATION_MAP[rotateDirection]

  useEffect(() => {
    isMountedRef.current = true

    return () => {
      isMountedRef.current = false
      isAnimatingRef.current = false
    }
  }, [])

  const text = useMemo(() => {
    try {
      return extractTextFromChildren(children)
    } catch {
      return ""
    }
  }, [children])

  const characters = useMemo(() => {
    const words = text.split(" ")
    return words.map((word, i) => ({
      characters: splitIntoCharacters(word),
      needsSpace: i !== words.length - 1,
    }))
  }, [text])

  const charOffsets = useMemo(() => {
    const offsets = [0]
    for (const word of characters) {
      offsets.push(offsets.at(-1)! + word.characters.length)
    }
    return offsets
  }, [characters])

  const getStaggerDelay = useCallback(
    (index: number, totalChars: number) => {
      if (staggerFrom === "first") return index * staggerDuration
      if (staggerFrom === "last")
        return (totalChars - 1 - index) * staggerDuration
      if (staggerFrom === "center") {
        const center = Math.floor(totalChars / 2)
        return Math.abs(center - index) * staggerDuration
      }
      if (staggerFrom === "random") {
        const randomIndex = Math.floor(Math.random() * totalChars)
        return Math.abs(randomIndex - index) * staggerDuration
      }
      return Math.abs(staggerFrom - index) * staggerDuration
    },
    [staggerFrom, staggerDuration]
  )

  const handleHoverStart = useCallback(async () => {
    if (isAnimatingRef.current) return
    isAnimatingRef.current = true

    try {
      const totalChars = characters.reduce(
        (sum, word) => sum + word.characters.length,
        0
      )

      const delays = Array.from({ length: totalChars }, (_, i) =>
        getStaggerDelay(i, totalChars)
      )

      await animate(
        ".text-3d-flip-char",
        { transform: rotationTransform },
        {
          ...transition,
          delay: (i: number) => delays[i],
        }
      )

      if (!isMountedRef.current) return

      await animate(
        ".text-3d-flip-char",
        { transform: "rotateX(0deg) rotateY(0deg)" },
        { duration: 0 }
      )
    } finally {
      if (isMountedRef.current) {
        isAnimatingRef.current = false
      }
    }
  }, [characters, transition, getStaggerDelay, rotationTransform, animate])

  return (
    <ElementTag
      className={cn("relative flex flex-wrap", className)}
      onMouseEnter={handleHoverStart}
      ref={scope}
      {...props}
    >
      <span className="sr-only">{text}</span>

      {characters.map((wordObj, wordIndex) => (
        <span key={wordIndex} className="inline-flex">
          {wordObj.characters.map((char, charIndex) => (
            <CharBox
              key={charOffsets[wordIndex] + charIndex}
              char={char}
              textClassName={textClassName}
              flipTextClassName={flipTextClassName}
              rotateDirection={rotateDirection}
            />
          ))}
          {wordObj.needsSpace && <span className="whitespace-pre"> </span>}
        </span>
      ))}
    </ElementTag>
  )
}

interface CharBoxProps {
  char: string
  textClassName?: string
  flipTextClassName?: string
  rotateDirection: "top" | "right" | "bottom" | "left"
}

const SECOND_FACE_TRANSFORMS = {
  top: "rotateX(-90deg) translateZ(0.5lh)",
  right:
    "rotateY(90deg) translateX(50%) rotateY(-90deg) translateX(-50%) rotateY(-90deg) translateX(50%)",
  bottom: "rotateX(90deg) translateZ(0.5lh)",
  left: "rotateY(90deg) translateX(50%) rotateY(-90deg) translateX(50%) rotateY(-90deg) translateX(50%)",
} as const

const FRONT_FACE_TRANSFORMS = {
  top: "translateZ(0.5lh)",
  bottom: "translateZ(0.5lh)",
  left: "rotateY(90deg) translateX(50%) rotateY(-90deg)",
  right: "rotateY(-90deg) translateX(50%) rotateY(90deg)",
} as const

const CONTAINER_TRANSFORMS = {
  top: "translateZ(-0.5lh)",
  bottom: "translateZ(-0.5lh)",
  left: "rotateY(90deg) translateX(50%) rotateY(-90deg)",
  right: "rotateY(90deg) translateX(50%) rotateY(-90deg)",
} as const

const CharBox = memo(
  ({
    char,
    textClassName,
    flipTextClassName,
    rotateDirection,
  }: CharBoxProps) => (
    <span
      className="text-3d-flip-char inline transform-3d"
      style={{ transform: CONTAINER_TRANSFORMS[rotateDirection] }}
    >
      <span
        className={cn("relative h-[1lh] backface-hidden", textClassName)}
        style={{ transform: FRONT_FACE_TRANSFORMS[rotateDirection] }}
      >
        {char}
      </span>
      <span
        className={cn(
          "absolute top-0 left-0 h-[1lh] backface-hidden",
          flipTextClassName
        )}
        style={{ transform: SECOND_FACE_TRANSFORMS[rotateDirection] }}
      >
        {char}
      </span>
    </span>
  )
)

CharBox.displayName = "CharBox"
Text3DFlip.displayName = "Text3DFlip"

export Text3DFlip
```

## Usage

```tsx
import Text3DFlip from "@/components/ui/text-3d-flip"
```

```tsx
<Text3DFlip
  className="bg-background"
  textClassName="bg-background text-foreground"
  flipTextClassName="bg-background text-foreground"
  rotateDirection="top"
>
  Stay hungry, stay foolish
</Text3DFlip>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | Content to split and animate |
| `as` | `ElementType` | `"p"` | Element to render as |
| `className` | `string` | — | Classes on the container |
| `textClassName` | `string` | — | Classes on the visible face |
| `flipTextClassName` | `string` | — | Classes on the back face |
| `staggerDuration` | `number` | `0.05` | Delay between letters, in seconds |
| `staggerFrom` | `"first" \| "last" \| "center" \| number \| "random"` | `"first"` | Stagger origin |
| `transition` | Motion transition | spring, damping 30, stiffness 300 | Per-letter transition |
| `rotateDirection` | `"top" \| "right" \| "bottom" \| "left"` | `"right"` | Flip axis |

## Notes for this project

1. **`export Text3DFlip` is invalid syntax.** The intended line is `export default Text3DFlip`
   (the usage example imports it as a default). As pasted, the file does not compile at all.
2. **`staggerFrom="random"` is not a wave.** It picks a *new* random index inside
   `getStaggerDelay`, once per character, so every letter gets an unrelated delay. The result is
   noise rather than a stagger from a random point. To do what the prop name says, pick the index
   once, outside the loop.
3. **`props` spread is typed as `{}`.** The interface does not extend `ComponentPropsWithoutRef`, so
   callers cannot pass `id`, `aria-*`, `onClick` or anything else — TypeScript will reject them even
   though they are spread onto the element.
4. **`0.5lh` / `h-[1lh]`** is the `lh` unit (line-height relative). Supported in current browsers,
   but the entire geometry depends on it, so it degrades badly anywhere older.
5. **`backface-hidden` on both faces plus `transform-3d`** — the back face is a duplicate of the front
   with the same character, so the "reveal" is a flip, not a content change. That means the effect
   carries zero information, which is the strongest argument against it beyond the design rule.
6. **Hover only, no focus.** Keyboard and touch users never trigger it. And the split letters are
   **not** `aria-hidden`, so screen readers get the `sr-only` copy *and* the per-letter spans — the
   sentence is announced twice, the second time letter by letter. Compare `SpinningText`, which does
   put `aria-hidden="true"` on each letter. The fix is one attribute.
7. **`isMountedRef` + `isAnimatingRef`** guards are careful and correct: they prevent overlapping
   hover runs and setState after unmount. Good practice worth copying into any imperative animation.

### What to take

`splitIntoCharacters` and `extractTextFromChildren`. Nothing else. If Phase 9 needs per-character
stagger, those two functions plus a plain opacity/translate reveal is the whole implementation.
