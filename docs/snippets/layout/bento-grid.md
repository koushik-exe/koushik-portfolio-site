# Bento Grid

- **Category:** layout
- **Source:** Magic UI — <https://magicui.design> (component: Bento Grid)
- **Collection:** Magic UI (magicui.design)
- **Stored:** 2026-12-05
- **Dependencies:** `@radix-ui/react-icons` — **not installed** (use `lucide-react`); shadcn `Button` via `npx shadcn@latest add button`
- **Status:** reference only — stored, not rebuilt in `src/` yet.

A CSS-grid bento: a three-column board of large rounded cards, each with its own background
artwork, an icon, a name, a line of description and a call to action that slides up on hover. The
grid span is set per card with a class string, so the layout is authored by hand rather than by a
data model.

## Props

### BentoGrid

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | – | The `BentoCard`s. |
| `className` | `string` | – | Extra classes for the grid. |

### BentoCard

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | – | Card title. |
| `className` | `string` | **required** | Grid span and per-card styling. |
| `background` | `ReactNode` | – | Artwork rendered behind the content. |
| `Icon` | `React.ElementType` | – | Icon component; rendered at `h-12 w-12`. |
| `description` | `string` | – | Supporting line under the title. |
| `href` | `string` | – | Destination of the call to action. |
| `cta` | `string` | – | Link label. |

Both components extend `ComponentPropsWithoutRef<"div">`, so any div attribute (`id`, `aria-*`,
`onClick`, …) is accepted and spread onto the root.

## Source code

```tsx
import { type ComponentPropsWithoutRef, type ReactNode } from "react"
import { ArrowRightIcon } from "@radix-ui/react-icons"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface BentoGridProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode
  className?: string
}

interface BentoCardProps extends ComponentPropsWithoutRef<"div"> {
  name: string
  className: string
  background: ReactNode
  Icon: React.ElementType
  description: string
  href: string
  cta: string
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div
      className={cn(
        "grid w-full auto-rows-[22rem] grid-cols-3 gap-4",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  ...props
}: BentoCardProps) => (
  <div
    key={name}
    className={cn(
      "group relative col-span-3 flex flex-col justify-between overflow-hidden rounded-xl",
      // light styles
      "bg-background [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]",
      // dark styles
      "dark:bg-background transform-gpu dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset] dark:[border:1px_solid_rgba(255,255,255,.1)]",
      className
    )}
    {...props}
  >
    <div>{background}</div>
    <div className="p-4">
      <div className="pointer-events-none z-10 flex transform-gpu flex-col gap-1 transition-all duration-300 lg:group-hover:-translate-y-10">
        <Icon className="h-12 w-12 origin-left transform-gpu text-neutral-700 transition-all duration-300 ease-in-out group-hover:scale-75" />
        <h3 className="text-xl font-semibold text-neutral-700 dark:text-neutral-300">
          {name}
        </h3>
        <p className="max-w-lg text-neutral-400">{description}</p>
      </div>

      <div
        className={cn(
          "pointer-events-none flex w-full translate-y-0 transform-gpu flex-row items-center transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 lg:hidden"
        )}
      >
        <Button
          variant="link"
          asChild
          size="sm"
          className="pointer-events-auto p-0"
        >
          <a href={href}>
            {cta}
            <ArrowRightIcon className="ms-2 h-4 w-4 rtl:rotate-180" />
          </a>
        </Button>
      </div>
    </div>

    <div
      className={cn(
        "pointer-events-none absolute bottom-0 hidden w-full translate-y-10 transform-gpu flex-row items-center p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 lg:flex"
      )}
    >
      <Button
        variant="link"
        asChild
        size="sm"
        className="pointer-events-auto p-0"
      >
        <a href={href}>
          {cta}
          <ArrowRightIcon className="ms-2 h-4 w-4 rtl:rotate-180" />
        </a>
      </Button>
    </div>

    <div className="pointer-events-none absolute inset-0 transform-gpu transition-all duration-300 group-hover:bg-black/3 group-hover:dark:bg-neutral-800/10" />
  </div>
)

export { BentoCard, BentoGrid }

```

## Component CSS

No CSS file. All styling is Tailwind utility classes in the source. The demo's hard-coded
`zinc`/`neutral` palette, raw `rgb(...)` shadows and colour literals must be re-derived from the
theme tokens before this is rebuilt.

## Notes for this project

Dependencies: the demo imports `ArrowRightIcon` from `@radix-ui/react-icons`, which is **not
installed**. This project already has `lucide-react`; use `ArrowRight` from there. `Button` is a
shadcn component and should be added with `npx shadcn@latest add button`, not hand-copied.

Good fits: a features or "what I do" board on `/`, or a projects overview where the cards are large
and few. Six cards is the sensible ceiling.

Before it could ship here:

1. **Rank 3 — the desktop call to action is invisible to keyboard users.** It sits at
   `opacity-0` and only appears on `lg:group-hover`. Tabbing to the link gives no visible cue, which
   fails focus visibility. Reveal it on `group-focus-within` as well, or keep it visible.
2. **Rank 3 — the grid is a fixed three columns of 22rem rows.** `grid-cols-3` with
   `auto-rows-[22rem]` is unusable at 375px; the official demo relies on per-card `md:` classes and
   still squeezes. Rebuild as `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` with an auto row height.
3. **Rank 3 — `BentoCardProps.className` is required** and doubles as the grid span. A missing or
   mistyped class silently collapses the layout, and there is no responsive data model. Pass a
   `span` value and derive the classes, or keep a small typed map.
4. **Rank 3 — heading level is hard-coded to `h3`.** On a page whose section heading is `h2` that is
   fine; on `/projects` where cards follow an `h1`, the outline depends on whatever the caller
   renders. Take an `as` prop like the Kokonut components do.
5. **Rank 3 — the hover overlay is decorative and covers the card** with
   `absolute inset-0` + `bg-black/3`. It is `pointer-events-none`, so it is safe, but it must stay
   out of the accessibility tree (it already has no content).
6. **Rank 2 — a bento invites invented claims.** The source ships no data, but the pattern is
   usually filled with fake metrics ("99.9% uptime", "10k users"). Every card here must be a real
   capability from `PROFILE.md`; no client logos and no numbers that were not measured.
7. **Rank 1 — no data.** The background node is whatever the caller passes; never pass a screenshot
   or a dashboard with real private data.
8. **Theme.** `text-neutral-700`, `text-neutral-400`, `bg-black/3` and two raw rgba shadows are
   hard-coded. Re-derive them from `--foreground`, `--muted-foreground`, `--card` and `--border`.
9. **Layout.** The icon shrinks to 75% and the text lifts 2.5rem on hover, so the card needs enough
   height for the description; with `auto-rows-[22rem]` a long description clips. Use a min-height
   row instead.
