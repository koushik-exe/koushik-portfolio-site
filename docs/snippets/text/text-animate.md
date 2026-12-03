# Text Animate

- **Category:** text
- **Source:** Magic UI — <https://magicui.design/docs/components/text-animate>
- **Author:** dillionverma
- **Original date:** 2025-01-01
- **Stored:** 2026-12-03
- **Status:** reference only (not adapted, not installed)

Splits a string into text / words / characters / lines and animates the pieces in with a named
preset (`fadeIn`, `blurIn`, `blurInUp`, `blurInDown`, `slideUp`, `slideDown`, `slideLeft`,
`slideRight`, `scaleUp`, `scaleDown`) or custom motion variants.

## Why it is in the library

This is the most reusable text idea in the set so far. The split-by mode + stagger pattern is what
you want for a hero headline or a section title that arrives word by word. The preset table is a
useful catalogue of "quiet" entrances we can borrow one at a time — `fadeIn` and `slideUp` are the
only two that plausibly belong in a recruiter-facing portfolio.

## Original installation

```bash
npx shadcn@latest add @magicui/text-animate
```

## Source code

```tsx
"use client"

import { memo } from "react"
import {
  AnimatePresence,
  motion,
  type DOMMotionComponents,
  type MotionProps,
  type Variants,
} from "motion/react"

import { cn } from "@/lib/utils"

type AnimationType = "text" | "word" | "character" | "line"
type AnimationVariant =
  | "fadeIn"
  | "blurIn"
  | "blurInUp"
  | "blurInDown"
  | "slideUp"
  | "slideDown"
  | "slideLeft"
  | "slideRight"
  | "scaleUp"
  | "scaleDown"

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

interface TextAnimateProps extends Omit<MotionProps, "children"> {
  /**
   * The text content to animate
   */
  children: string
  /**
   * The class name to be applied to the component
   */
  className?: string
  /**
   * The class name to be applied to each segment
   */
  segmentClassName?: string
  /**
   * The delay before the animation starts
   */
  delay?: number
  /**
   * The duration of the animation
   */
  duration?: number
  /**
   * Custom motion variants for the animation
   */
  variants?: Variants
  /**
   * The element type to render
   */
  as?: MotionElementType
  /**
   * How to split the text ("text", "word", "character")
   */
  by?: AnimationType
  /**
   * Whether to start animation when component enters viewport
   */
  startOnView?: boolean
  /**
   * Whether to animate only once
   */
  once?: boolean
  /**
   * The animation preset to use
   */
  animation?: AnimationVariant
  /**
   * Whether to enable accessibility features (default: true)
   */
  accessible?: boolean
}

const staggerTimings: Record<AnimationType, number> = {
  text: 0.06,
  word: 0.05,
  character: 0.03,
  line: 0.06,
}

const defaultContainerVariants = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      delayChildren: 0,
      staggerChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
}

const defaultItemVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
  },
  exit: {
    opacity: 0,
  },
}

const defaultItemAnimationVariants: Record<
  AnimationVariant,
  { container: Variants; item: Variants }
> = {
  fadeIn: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, y: 20 },
      show: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.3,
        },
      },
      exit: {
        opacity: 0,
        y: 20,
        transition: { duration: 0.3 },
      },
    },
  },
  blurIn: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(10px)" },
      show: {
        opacity: 1,
        filter: "blur(0px)",
        transition: {
          duration: 0.3,
        },
      },
      exit: {
        opacity: 0,
        filter: "blur(10px)",
        transition: { duration: 0.3 },
      },
    },
  },
  blurInUp: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(10px)", y: 20 },
      show: {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        transition: {
          y: { duration: 0.3 },
          opacity: { duration: 0.4 },
          filter: { duration: 0.3 },
        },
      },
      exit: {
        opacity: 0,
        filter: "blur(10px)",
        y: 20,
        transition: {
          y: { duration: 0.3 },
          opacity: { duration: 0.4 },
          filter: { duration: 0.3 },
        },
      },
    },
  },
  blurInDown: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(10px)", y: -20 },
      show: {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        transition: {
          y: { duration: 0.3 },
          opacity: { duration: 0.4 },
          filter: { duration: 0.3 },
        },
      },
    },
  },
  slideUp: {
    container: defaultContainerVariants,
    item: {
      hidden: { y: 20, opacity: 0 },
      show: {
        y: 0,
        opacity: 1,
        transition: {
          duration: 0.3,
        },
      },
      exit: {
        y: -20,
        opacity: 0,
        transition: {
          duration: 0.3,
        },
      },
    },
  },
  slideDown: {
    container: defaultContainerVariants,
    item: {
      hidden: { y: -20, opacity: 0 },
      show: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.3 },
      },
      exit: {
        y: 20,
        opacity: 0,
        transition: { duration: 0.3 },
      },
    },
  },
  slideLeft: {
    container: defaultContainerVariants,
    item: {
      hidden: { x: 20, opacity: 0 },
      show: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.3 },
      },
      exit: {
        x: -20,
        opacity: 0,
        transition: { duration: 0.3 },
      },
    },
  },
  slideRight: {
    container: defaultContainerVariants,
    item: {
      hidden: { x: -20, opacity: 0 },
      show: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.3 },
      },
      exit: {
        x: 20,
        opacity: 0,
        transition: { duration: 0.3 },
      },
    },
  },
  scaleUp: {
    container: defaultContainerVariants,
    item: {
      hidden: { scale: 0.5, opacity: 0 },
      show: {
        scale: 1,
        opacity: 1,
        transition: {
          duration: 0.3,
          scale: {
            type: "spring",
            damping: 15,
            stiffness: 300,
          },
        },
      },
      exit: {
        scale: 0.5,
        opacity: 0,
        transition: { duration: 0.3 },
      },
    },
  },
  scaleDown: {
    container: defaultContainerVariants,
    item: {
      hidden: { scale: 1.5, opacity: 0 },
      show: {
        scale: 1,
        opacity: 1,
        transition: {
          duration: 0.3,
          scale: {
            type: "spring",
            damping: 15,
            stiffness: 300,
          },
        },
      },
      exit: {
        scale: 1.5,
        opacity: 0,
        transition: { duration: 0.3 },
      },
    },
  },
}

const TextAnimateBase = ({
  children,
  delay = 0,
  duration = 0.3,
  variants,
  className,
  segmentClassName,
  as: Component = "p",
  startOnView = true,
  once = false,
  by = "word",
  animation = "fadeIn",
  accessible = true,
  ...props
}: TextAnimateProps) => {
  const MotionComponent = motionElements[Component]

  let segments: string[] = []
  switch (by) {
    case "word":
      segments = children.split(/(\s+)/)
      break
    case "character":
      segments = children.split("")
      break
    case "line":
      segments = children.split("\n")
      break
    case "text":
    default:
      segments = [children]
      break
  }

  const finalVariants = variants
    ? {
        container: {
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: {
              opacity: { duration: 0.01, delay },
              delayChildren: delay,
              staggerChildren: duration / segments.length,
            },
          },
          exit: {
            opacity: 0,
            transition: {
              staggerChildren: duration / segments.length,
              staggerDirection: -1,
            },
          },
        },
        item: variants,
      }
    : animation
      ? {
          container: {
            ...defaultItemAnimationVariants[animation].container,
            show: {
              ...defaultItemAnimationVariants[animation].container.show,
              transition: {
                delayChildren: delay,
                staggerChildren: duration / segments.length,
              },
            },
            exit: {
              ...defaultItemAnimationVariants[animation].container.exit,
              transition: {
                staggerChildren: duration / segments.length,
                staggerDirection: -1,
              },
            },
          },
          item: defaultItemAnimationVariants[animation].item,
        }
      : { container: defaultContainerVariants, item: defaultItemVariants }

  return (
    <AnimatePresence mode="popLayout">
      <MotionComponent
        variants={finalVariants.container as Variants}
        initial="hidden"
        whileInView={startOnView ? "show" : undefined}
        animate={startOnView ? undefined : "show"}
        exit="exit"
        className={cn("whitespace-pre-wrap", className)}
        viewport={{ once }}
        aria-label={accessible ? children : undefined}
        {...props}
      >
        {accessible && <span className="sr-only">{children}</span>}
        {segments.map((segment, i) => (
          <motion.span
            key={`${by}-${segment}-${i}`}
            variants={finalVariants.item}
            custom={i * staggerTimings[by]}
            className={cn(
              by === "line" ? "block" : "inline-block whitespace-pre",
              by === "character" && "",
              segmentClassName
            )}
            aria-hidden={accessible ? true : undefined}
          >
            {segment}
          </motion.span>
        ))}
      </MotionComponent>
    </AnimatePresence>
  )
}

// Export the memoized version
export const TextAnimate = memo(TextAnimateBase)
```

## Usage

```tsx
import { TextAnimate } from "@/components/ui/text-animate"
```

```tsx
<TextAnimate animation="blurInUp" by="word">
  Blur in by word
</TextAnimate>
```

```tsx
<TextAnimate as="h1" by="word" animation="slideUp" once>
  Data that answers the business question.
</TextAnimate>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `string` | `-` | The text content to animate |
| `className` | `string` | `-` | Class applied to the component |
| `segmentClassName` | `string` | `-` | Class applied to each segment |
| `delay` | `number` | `0` | Delay before the animation starts (s) |
| `duration` | `number` | `0.3` | Duration of the animation (s) |
| `variants` | `Variants` | `-` | Custom motion variants |
| `as` | `"article" \| "div" \| "h1"…"h6" \| "li" \| "p" \| "section" \| "span"` | `"p"` | Element to render as |
| `by` | `"text" \| "word" \| "character" \| "line"` | `"word"` | How to split the text |
| `startOnView` | `boolean` | `true` | Start when the element scrolls into view |
| `once` | `boolean` | `false` | Animate only once |
| `animation` | `AnimationVariant` | `"fadeIn"` | Animation preset |
| `accessible` | `boolean` | `true` | Render a screen-reader label |

## Notes for this project

Dependencies: none new. `motion` v14 and `motion/react` are correct, `cn` exists at
`src/lib/utils.ts`. No keyframes needed — unlike `TypingAnimation`, this one has no custom CSS.

Bugs and rough edges in the source, in the order they matter here:

1. **No `prefers-reduced-motion` handling.** Every preset moves, blurs or scales. A rebuilt version
   has to read the media query and render the final state immediately, or the whole idea is out.
2. **Invisible without JS.** `initial="hidden"` plus `whileInView` means motion writes `opacity: 0`
   (and a blur or translate) into the server HTML. If hydration is slow or fails, the headline is
   blank. For the hero that is unacceptable: either animate only `y`/`blur` without hiding opacity, or
   gate the animation behind a client-only mount while the real text stays in the markup.
3. **`once={false}` by default.** Text re-animates on every scroll pass, both directions. Any use
   here needs `once` set to `true`.
4. **`by="character"` breaks emoji and accents.** `children.split("")` splits UTF-16 code units, so
   an emoji becomes two broken halves. `TypingAnimation` got this right with `Array.from`. If we ever
   need per-character, use `Array.from(children)` — and note it breaks Arabic/Hindi shaping and
   ligatures, which is a hard no for a text-heavy page.
5. **Duplicate text in the DOM.** The `sr-only` copy plus the visible segments means the copy exists
   twice for selection and copy/paste. Screen readers are handled correctly (`aria-hidden` on
   segments), but `aria-label` on a `p` is not reliably honoured — the `sr-only` span is what
   actually does the work. A rebuild should keep the span and drop the `aria-label`.
6. **Dead `custom` prop.** `custom={i * staggerTimings[by]}` is passed but no variant is a function,
   so the stagger comes from `staggerChildren` and the `staggerTimings` table is unused. Harmless,
   but do not copy it into a rebuild thinking it does something.
7. **`AnimatePresence` is pointless here.** The child is never conditionally rendered, so `exit` can
   never fire and `mode="popLayout"` only adds a wrapper. A rebuild can drop both.
8. **Split words lose semantics.** Splitting on `/(\s+)/` and wrapping each piece in
   `inline-block whitespace-pre` keeps spacing, but it stops the line from breaking naturally in
   some cases and defeats hyphenation and `text-wrap: balance`. For a long paragraph, prefer
   `by="line"` or animate the container instead.

Recommendation: if we want a headline entrance, take the *idea* (split words, stagger 40–60ms,
fade + 8–12px rise) and write it as a small `TextReveal` in `src/components/motion/` driven by
`src/lib/motion.ts` tokens, with `once`, reduced-motion, and the full text in the SSR markup.
