# Word Rotate

- **Category:** text
- **Source:** Magic UI — <https://magicui.design/docs/components/word-rotate>
- **Author:** dillionverma
- **Original date:** 2024-05-21
- **Stored:** 2026-12-03
- **Status:** reference only — **allowed from 3.2 (2026-12-03)**. Looping is no longer banned; the
  heading-level and interval bugs below still need fixing.

Cycles through an array of words on an interval, sliding each one up and the previous one out.

## Why it was rejected (before 3.2)

1. **Section 1.3 banned "autoplaying or looping motion".** That line was removed on 2026-12-03, so
   the rotation itself is legal now.
2. **It hard-codes `motion.h1`.** Every instance renders an `h1`, whatever the context. Two of these
   on a page is two `h1`s; one inside a section is a level jump. This project lints with
   `eslint-plugin-jsx-a11y` and writes metadata per page, so a component that dictates heading level
   is not usable.
3. **Width is not reserved**, so the line reflows every 2.5s as words of different lengths swap. On
   a centred hero that is a visible jitter.

## What is worth stealing

`<MotionConfig reducedMotion="user">` is the correct one-line way to make Motion respect the OS
setting for a subtree. It is the only snippet so far that uses it, and our Phase 9 reveal primitive
should have it even though we also check the query ourselves (belt and braces: `useReducedMotion()`
for logic that must change, `MotionConfig` for everything that only animates).

Note that `reducedMotion="user"` only disables *transform* animations — opacity still animates. So
under `reduce` this component still cross-fades. It does not produce a truly static state.

## Original installation

```bash
npx shadcn@latest add @magicui/word-rotate
```

## Source code

```tsx
"use client"

import { useEffect, useState } from "react"
import {
  AnimatePresence,
  motion,
  MotionConfig,
  type MotionProps,
} from "motion/react"

import { cn } from "@/lib/utils"

interface WordRotateProps {
  words: string[]
  duration?: number
  motionProps?: MotionProps
  className?: string
}

export function WordRotate({
  words,
  duration = 2500,
  motionProps = {
    initial: { opacity: 0, y: -50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 50 },
    transition: { duration: 0.25, ease: "easeOut" },
  },
  className,
}: WordRotateProps) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length)
    }, duration)

    // Clean up interval on unmount
    return () => clearInterval(interval)
  }, [words, duration])

  return (
    <div className="overflow-hidden py-2">
      <MotionConfig reducedMotion="user">
        <AnimatePresence mode="wait">
          <motion.h1
            key={words[index]}
            className={cn(className)}
            {...motionProps}
          >
            {words[index]}
          </motion.h1>
        </AnimatePresence>
      </MotionConfig>
    </div>
  )
}
```

## Usage

```tsx
import { WordRotate } from "@/components/ui/word-rotate"
```

```tsx
<WordRotate words={["Word", "Rotate"]} />
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `className` | `string` | `-` | Classes on the rotating element |
| `duration` | `number` | `2500` | Time each word is shown, in ms |
| `words` | `string[]` | `""` | Words to rotate through |
| `motionProps` | `MotionProps` | see source | Motion props for each word |

## Notes for this project

1. **The interval resets on every parent render.** `words` is in the dependency array, and callers
   almost always pass an inline array literal (`words={["Data Analyst", …]}`), which is a new
   identity on every render. Any state change in the parent clears and restarts the timer, so the
   rotation stutters or stalls. Pass a memoised array or take the words as a stable prop.
2. **`className` goes on the `h1`, not the wrapper.** The `overflow-hidden py-2` wrapper cannot be
   styled by the caller at all, which matters because that wrapper is what clips the slide.
3. **`mode="wait"`** means the old word finishes leaving before the new one enters, so there is a
   moment where the line is empty. On a hero that reads as a flash.
4. **No `aria-live`, which is correct** — but the text under the cursor changes. Never put this in a
   link or button; the accessible name would change mid-interaction.
5. **`motionProps` default is an object literal in the parameter list**, recreated on every render.
   Harmless (it is only spread into JSX) but it defeats reference equality if anyone later memoises.

### If rotating words are ever wanted

The legal version is a **static** list, not a rotation: two or three job titles set on one line
separated by a hairline, all visible at once. `PROFILE.md` already gives the three targets — Data
Analyst, Business Analyst, MIS Analyst — and showing all three is more honest than cycling them.
