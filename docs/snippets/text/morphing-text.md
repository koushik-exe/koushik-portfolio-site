# Morphing Text

- **Category:** text
- **Source:** Magic UI — <https://magicui.design/docs/components/morphing-text>
- **Author:** magicui (credit: [@luis-code](https://luis-code.vercel.app/))
- **Original date:** 2024-09-02
- **Stored:** 2026-12-03
- **Status:** **rejected** — it renders **no text at all** on the server, uses duplicate DOM ids, and
  does not compile. Looping is no longer a reason.

Blurs one word out while another blurs in, using an SVG `feColorMatrix` threshold filter so the
crossfade looks like liquid rather than a dissolve. Runs on a `requestAnimationFrame` loop forever.

## Why it is rejected

1. **Section 5 / SSR:** the two `<span>`s are rendered **empty**. All text is injected later via
   `textContent` inside `useEffect`. With JS disabled, or before hydration, the headline is a blank
   box. This is the worst offender for the "readable before any script runs" rule of anything
   collected so far.
2. **Duplicate DOM ids.** `<SvgFilters />` renders `id="filters"` and `<filter id="threshold">` once
   per instance. Two instances on a page means duplicate ids, and the second one silently resolves to
   the first instance's filter.
3. **It does not compile.** `Texts` and `SvgFilters` use `React.FC` with no `React` import and no
   `allowUmdGlobalAccess`, so it fails with `TS2503: Cannot find namespace 'React'`.
4. **Fixed typography** (`text-[40pt]`, `h-16 md:h-24`, `max-w-3xl`, `font-sans font-bold`) is no
   longer a rejection. It is just a component that decides its own size.

## Original installation

```bash
npx shadcn@latest add @magicui/morphing-text
```

## Source code

```tsx
"use client"

import { useCallback, useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

const morphTime = 1.5
const cooldownTime = 0.5

const useMorphingText = (texts: string[]) => {
  const textIndexRef = useRef(0)
  const morphRef = useRef(0)
  const cooldownRef = useRef(0)
  const timeRef = useRef(new Date())

  const text1Ref = useRef<HTMLSpanElement>(null)
  const text2Ref = useRef<HTMLSpanElement>(null)

  const setStyles = useCallback(
    (fraction: number) => {
      const [current1, current2] = [text1Ref.current, text2Ref.current]
      if (!current1 || !current2) return

      current2.style.filter = `blur(${Math.min(8 / fraction - 8, 100)}px)`
      current2.style.opacity = `${Math.pow(fraction, 0.4) * 100}%`

      const invertedFraction = 1 - fraction
      current1.style.filter = `blur(${Math.min(
        8 / invertedFraction - 8,
        100
      )}px)`
      current1.style.opacity = `${Math.pow(invertedFraction, 0.4) * 100}%`

      current1.textContent = texts[textIndexRef.current % texts.length]
      current2.textContent = texts[(textIndexRef.current + 1) % texts.length]
    },
    [texts]
  )

  const doMorph = useCallback(() => {
    morphRef.current -= cooldownRef.current
    cooldownRef.current = 0

    let fraction = morphRef.current / morphTime

    if (fraction > 1) {
      cooldownRef.current = cooldownTime
      fraction = 1
    }

    setStyles(fraction)

    if (fraction === 1) {
      textIndexRef.current++
    }
  }, [setStyles])

  const doCooldown = useCallback(() => {
    morphRef.current = 0
    const [current1, current2] = [text1Ref.current, text2Ref.current]
    if (current1 && current2) {
      current2.style.filter = "none"
      current2.style.opacity = "100%"
      current1.style.filter = "none"
      current1.style.opacity = "0%"
    }
  }, [])

  useEffect(() => {
    let animationFrameId: number

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      const newTime = new Date()
      const dt = (newTime.getTime() - timeRef.current.getTime()) / 1000
      timeRef.current = newTime

      cooldownRef.current -= dt

      if (cooldownRef.current <= 0) doMorph()
      else doCooldown()
    }

    animate()
    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [doMorph, doCooldown])

  return { text1Ref, text2Ref }
}

interface MorphingTextProps {
  className?: string
  texts: string[]
}

const Texts: React.FC<Pick<MorphingTextProps, "texts">> = ({ texts }) => {
  const { text1Ref, text2Ref } = useMorphingText(texts)
  return (
    <>
      <span
        className="absolute inset-x-0 top-0 m-auto inline-block w-full"
        ref={text1Ref}
      />
      <span
        className="absolute inset-x-0 top-0 m-auto inline-block w-full"
        ref={text2Ref}
      />
    </>
  )
}

const SvgFilters: React.FC = () => (
  <svg
    id="filters"
    className="fixed h-0 w-0"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <filter id="threshold">
        <feColorMatrix
          in="SourceGraphic"
          type="matrix"
          values="1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                  0 0 0 255 -140"
        />
      </filter>
    </defs>
  </svg>
)

export const MorphingText: React.FC<MorphingTextProps> = ({
  texts,
  className,
}) => (
  <div
    className={cn(
      "relative mx-auto h-16 w-full max-w-3xl text-center font-sans text-[40pt] leading-none font-bold filter-[url(#threshold)_blur(0.6px)] md:h-24 lg:text-[6rem]",
      className
    )}
  >
    <Texts texts={texts} />
    <SvgFilters />
  </div>
)
```

## Usage

```tsx
import { MorphingText } from "@/components/ui/morphing-text"
```

```tsx
<MorphingText texts={["Hello", "World"]} />
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `texts` | `string[]` | `[]` | Strings to morph between |
| `className` | `string?` | `""` | Classes for the container |

## Notes for this project

1. **Timing uses `new Date()`.** Wall-clock time jumps when the OS adjusts the clock, on
   sleep/resume, and on some NTP syncs. A single forward jump of a second produces a `dt` spike and
   the morph snaps. `performance.now()` is the correct clock for animation deltas — the author of
   `HyperText` got that right and this one did not.
2. **`setStyles` runs every frame and rewrites `textContent`** even when the string has not changed,
   so the browser re-lays-out both spans continuously.
3. **`filter: blur()` is animated on text**, which is one of the most expensive things you can do per
   frame — it cannot be composited and forces a paint of the whole layer.
4. **`React.FC` again with no `React` import** (`Texts` and `SvgFilters`), the same `TS2503` problem
   as `SparklesText` and `AnimatedGradientText`.
5. **`8 / fraction` divides by zero** at `fraction = 0`, giving `Infinity`, then clamped to `100px`.
   It works by accident.
6. **No in-view gating**, so the loop burns CPU on every page that mounts it, forever.
7. **`SvgFilters` is rendered per instance** but is a fixed global asset — it belongs in the root
   layout exactly once, with a unique id.

Nothing worth borrowing in its current form. The one idea with merit — an SVG threshold filter for a
liquid crossfade — is also the most expensive part. Fix the empty server HTML, the duplicate ids and
the missing React import before considering it.
