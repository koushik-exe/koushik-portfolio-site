# SNIPPET LIBRARY

A reference shelf, **not** a component library.

Code collected from the internet (Magic UI, Aceternity, 21st.dev, CodePen, etc.) is stored here so
we can look up structure, interaction ideas and prop shapes when a UI decision comes up. Nothing in
this folder is imported by the app. Nothing here ships to a page until it has been rebuilt with this
project's stack (`DESIGN.md` 3.3 allows any style).

## Rules for everything in this folder

1. **Reference only.** No page or component may import from `docs/`. To use an idea, rebuild it in
   `src/components/` with this project's stack. Reusing shadcn primitives, `lucide-react` and theme
   tokens is preferred, not required.
2. **Four safety rules only.** Privacy, secrets, honesty and accessibility (`DESIGN.md` 1.3.1) can
   reject a snippet. Colour, gradients, glow, glass, 3D, shadows, decorative type and any motion are
   allowed. Record any accessibility or honesty issue in its notes.
3. **No surprise dependencies.** If a snippet needs a package we do not have, note it and ask before
   installing.
4. **Motion rules still apply.** Every animation must respect `prefers-reduced-motion` and must be
   cleaned up (`useEffect` cleanup or `useGSAP`).
5. **Never paste the demo copy.** Copy structure and behaviour, never the sample text.
6. **Record the source.** Each file keeps the original URL, author and date so we can go back.

## Categories

Folders are created only when a snippet lands in them, so the tree stays honest.

| Folder | Holds |
|---|---|
| `text/` | Typography, headings, animated text, counters, marquees, highlights, gradient/typing text |
| `cards/` | Project cards, profile cards, stat cards, feature cards, testimonial cards |
| `buttons/` | Button treatments, magnetic buttons, icon buttons, CTA rows |
| `nav/` | Navbars, menus, breadcrumbs, tabs, mobile drawers |
| `backgrounds/` | Grids, dots, beams, gradients, noise; all allowed now |
| `forms/` | Inputs, contact forms, validation states, file drops |
| `sections/` | Full page sections: hero, stats, timeline, FAQ, footer, testimonials |
| `tables/` | Data tables, filter bars, sort headers, empty states |
| `charts/` | Sparklines, bar/line compositions, KPI rows |
| `motion/` | Scroll effects, reveals, page transitions, hover micro-interactions |
| `layout/` | Grids, bento, split layouts, sticky sidebars |

If a snippet spans two categories, file it under the one the *page* would use it for and link the
other from the notes.

## Naming

`docs/snippets/<category>/<kebab-name>.md` — e.g. `text/typing-animation.md`,
`cards/spotlight-project-card.md`.

One snippet per file. Keep the original source code block intact so it stays a faithful reference,
then add our own `Notes for this project` section underneath.

## Why some snippets are rejected

**Policy changed 2026-12-03 (`DESIGN.md` 3.2 and 3.3): animation and every visual style are allowed.**
The old bans on gradients, neon, glass, 3D, shadows, looping motion, text animation and count-ups
are gone. Everything below is re-judged against 3.3.

A snippet is rejected only for one of these:

- **Accessibility:** hides content from crawlers or no-JS users, ignores `prefers-reduced-motion`,
  traps focus, or cannot be operated by keyboard.
- **Honesty:** invents metrics, testimonials, clients or claims, or changes the copy to say
  something untrue.
- **Privacy or secrets:** exposes a phone number, personal email, API key or token.
- **Correctness:** it does not compile, has duplicate ids, renders empty server HTML, or leaks
  memory because cleanup is missing.

Everything else is a matter of taste now. A snippet that fails only because it uses a gradient, a
loop or a bold colour is filed as **reference only**, with any real defects noted.

Rejection is not deletion. A rejected file keeps the full source, the exact rule it breaks, and any
technical defects found, so the same idea is answered once instead of re-argued every month.

## Index

| Snippet | Category | Source | Status |
|---|---|---|---|
| [Typing Animation](text/typing-animation.md) | text | Magic UI (imanubhardwaj) | reference only — motion allowed from 3.2; needs reduced-motion + SSR fix |
| [Text Animate](text/text-animate.md) | text | Magic UI (dillionverma) | reference only |
| [Aurora Text](text/aurora-text.md) | text | Magic UI (dillionverma) | reference only — visual allowed from 3.3; add a reduced-motion path |
| [Number Ticker](text/number-ticker.md) | text | Magic UI (dillionverma) | reference only — count-ups allowed from 3.2; fix the `0` in server HTML |
| [Animated Shiny Text](text/animated-shiny-text.md) | text | Magic UI (dillionverma) | reference only — visual allowed from 3.3; add a reduced-motion path |
| [Animated Gradient Text](text/animated-gradient-text.md) | text | Magic UI (dillionverma) | reference only — visual allowed from 3.3; fix the missing React import |
| [Dia Text Reveal](text/dia-text-reveal.md) | text | Magic UI (magicuidesign) | reference only — visual allowed from 3.3; **best engineering reference**, keep the mechanics |
| [Hyper Text](text/hyper-text.md) | text | Magic UI (SwayambhuPrasad) | reference only — effect allowed from 3.2; fix uppercase + `sr-only` |
| [Word Rotate](text/word-rotate.md) | text | Magic UI (dillionverma) | reference only — looping allowed from 3.2; fix the `h1` and interval reset |
| [Sparkles Text](text/sparkles-text.md) | text | Magic UI (Draxx0) | reference only — visual allowed from 3.3; fix the missing React import and cleanup |
| [Morphing Text](text/morphing-text.md) | text | Magic UI (magicui) | **rejected** — **empty server HTML**, duplicate ids, doesn't compile |
| [Spinning Text](text/spinning-text.md) | text | Magic UI (aayushbharti) | reference only — rotation allowed from 3.2; fix the zero-height container |
| [Text Highlighter](text/highlighter.md) | text | Magic UI (pratiyank) | reference only — needs `rough-notation` dependency approval |
| [Text 3D Flip](text/text-3d-flip.md) | text | Magic UI (aayushbharti) | reference only — tilt allowed from 3.2; fix the broken export line |

Status values: `reference only` (stored, not adapted), `adapted` (rebuilt in `src/`, note where),
`rejected` (kept for the record, with the reason).
