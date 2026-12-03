# Text Highlighter

- **Category:** text
- **Source:** Magic UI — <https://magicui.design/docs/components/highlighter>
- **Author:** pratiyank
- **Original date:** 2025-02-11
- **Stored:** 2026-12-03
- **Status:** **reference only** — the effect is fully legal from 3.3. The only blockers are a new
  dependency and a resize performance bug.

Draws a hand-drawn marker stroke (highlight, underline, circle, box, bracket, strike-through,
crossed-off) around inline text using `rough-notation`. One-shot, optionally when scrolled into view.

## Why it is worth keeping

It is **honest about being an annotation**. It animates once and stops, which suits emphasis well.
The user explicitly likes the look, and `DESIGN.md` 3.3 allows it. The job is to decide on the
dependency and fix the resize behaviour.

## What still needs work

1. **New dependency.** It requires `rough-notation`, which is not installed. `AGENTS.md` says ask
   before installing anything.
2. **It re-draws on every resize.** The `ResizeObserver` observes `document.body`, so any page-level
   resize (scrollbar appearing, mobile browser chrome collapsing) re-runs `hide()` + `show()` on
   every annotation on the page. Observe the annotated element instead.

## Original installation

```bash
pnpm add motion rough-notation
```

## Source code

```tsx
"use client"

import { useLayoutEffect, useRef } from "react"
import type React from "react"
import { useInView } from "motion/react"
import { annotate } from "rough-notation"
import { type RoughAnnotation } from "rough-notation/lib/model"

type AnnotationAction =
  | "highlight"
  | "underline"
  | "box"
  | "circle"
  | "strike-through"
  | "crossed-off"
  | "bracket"

interface HighlighterProps {
  children: React.ReactNode
  action?: AnnotationAction
  color?: string
  strokeWidth?: number
  animationDuration?: number
  iterations?: number
  padding?: number
  multiline?: boolean
  isView?: boolean
}

export function Highlighter({
  children,
  action = "highlight",
  color = "#ffd1dc",
  strokeWidth = 1.5,
  animationDuration = 600,
  iterations = 2,
  padding = 2,
  multiline = true,
  isView = false,
}: HighlighterProps) {
  const elementRef = useRef<HTMLSpanElement>(null)

  const isInView = useInView(elementRef, {
    once: true,
    margin: "-10%",
  })

  // If isView is false, always show. If isView is true, wait for inView
  const shouldShow = !isView || isInView

  useLayoutEffect(() => {
    const element = elementRef.current
    let annotation: RoughAnnotation | null = null
    let resizeObserver: ResizeObserver | null = null

    if (shouldShow && element) {
      const annotationConfig = {
        type: action,
        color,
        strokeWidth,
        animationDuration,
        iterations,
        padding,
        multiline,
      }

      const currentAnnotation = annotate(element, annotationConfig)
      annotation = currentAnnotation
      currentAnnotation.show()

      resizeObserver = new ResizeObserver(() => {
        currentAnnotation.hide()
        currentAnnotation.show()
      })

      resizeObserver.observe(element)
      resizeObserver.observe(document.body)
    }

    return () => {
      annotation?.remove()
      if (resizeObserver) {
        resizeObserver.disconnect()
      }
    }
  }, [
    shouldShow,
    action,
    color,
    strokeWidth,
    animationDuration,
    iterations,
    padding,
    multiline,
  ])

  return (
    <span ref={elementRef} className="relative inline-block bg-transparent">
      {children}
    </span>
  )
}
```

## Usage

```tsx
import { Highlighter } from "@/components/ui/highlighter"
```

```tsx
<p>
  The <Highlighter action="underline" color="#FF9800">Magic UI Highlighter</Highlighter> makes
  important <Highlighter action="highlight" color="#87CEFA">text stand out</Highlighter>{" "}
  effortlessly.
</p>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | required | Content to annotate |
| `color` | `string` | `"#ffd1dc"` | Stroke / fill colour |
| `action` | `highlight \| circle \| box \| bracket \| crossed-off \| strike-through \| underline` | `"highlight"` | Annotation type |
| `strokeWidth` | `number` | `1.5` | Stroke width in px |
| `animationDuration` | `number` | `600` | Draw duration in ms |
| `iterations` | `number` | `2` | Times the stroke is drawn (sketchy when > 1) |
| `padding` | `number` | `2` | Gap between text and stroke, px |
| `multiline` | `boolean` | `true` | Annotate across line breaks |
| `isView` | `boolean` | `false` | Wait for the element to enter the viewport |

## Notes for this project

1. **What it does to the DOM.** `rough-notation` injects an absolutely positioned SVG over the
   element and, for `multiline`, one per line box. It reserves no space, so a stroke with
   `padding > 0` can overlap the line above or below. With `multiline` on a wrapped sentence the
   result is two disconnected strokes that do not read as one mark.
2. **`useLayoutEffect` + `show()` runs before paint** whenever `isView` is false (the default), so
   every annotation on the page draws at mount — no in-view gating unless you opt in per instance.
3. **The observer is too broad.** Watching `document.body` means the whole page's annotations redraw
   when the mobile URL bar collapses. Watch the element only, and debounce.
4. **`iterations: 2`** is what makes it look hand-drawn; `1` looks like a clean stroke. If we ever
   build this ourselves, the sketchiness is a `stroke-dasharray` / slight rotation, not a redraw.
5. **`aria`:** the stroke is decorative and the text is real, so nothing is lost for screen readers.
   That part is fine.

### Options

`rough-notation` is one option. If the goal is "make this phrase stand out" on a page about data work,
three lighter tools already exist:

1. **A mono label** above or beside the phrase.
2. **A single accent word** in `--primary`.
3. **A 2px `--primary` rule under a short phrase.**

A real marker highlight is also fine. It can use a new `--highlight` token in `globals.css` for both
themes, or a direct colour. Adding a token keeps both themes consistent, but it is optional.
