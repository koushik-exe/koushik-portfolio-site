# SNIPPET LIBRARY

A reference shelf, **not** a component library.

**Curated by the developer (standing instruction, 2026-12-04).** Every file here was chosen
deliberately. Read the matching snippet files when a pattern benefits from them; they are optional
reference input, not required reading. Treat them as pre-approved research, not as suspect or
off-limits. They are still rebuilt in this project's stack, never pasted.

Code collected from the internet (Magic UI, Aceternity, 21st.dev, CodePen, etc.) is stored here so
we can look up structure, interaction ideas and prop shapes when a UI decision comes up. Nothing in
this folder is imported by the app. Nothing here ships to a page until it has been rebuilt with this
project's stack (`DESIGN.md` rank 4 allows any style).

**What we take:** component structure, props, state names, interaction and layout, accessibility
wiring, and animation mechanics.

**What we leave:** every word of demo copy — sample headings, button labels, file names, invented
metrics, placeholder people, testimonials and lorem ipsum. All visible copy in the portfolio comes
from `PROFILE.md`, or is a clearly marked TODO.

## Rules for everything in this folder

1. **Reference only.** No page or component may import from `docs/`. To use an idea, rebuild it in
   `src/components/` with this project's stack. Reusing shadcn primitives, `lucide-react` and theme
   tokens is preferred, not required.
2. **Ranked rules only.** Privacy (rank 1), honesty (rank 2), then accessibility and motion safety
   (rank 3) can reject a snippet (`DESIGN.md` 1.3.1). Colour, gradients, glow, glass, 3D, shadows,
   decorative type and any motion are rank 4 and allowed. Record any privacy, honesty or
   accessibility issue in its notes.
3. **No surprise dependencies.** If a snippet needs a package we do not have, note it and ask before
   installing.
4. **Motion rules still apply.** Every animation must respect `prefers-reduced-motion` and must be
   cleaned up (`useEffect` cleanup or `useGSAP`).
5. **Never paste the demo copy.** Copy structure, behaviour, props, layout and states; never the
   sample text, labels, file names, metrics, names, testimonials or demo data. Every visible word
   comes from `PROFILE.md` (or is a clearly marked TODO). The original demo text stays in the
   snippet file only as a faithful reference; it must not reach `src/`.
6. **Record the source.** Each file keeps the original URL, author and date so we can go back.
7. **Never carry the snippet's theme.** Every snippet ships its own colours — `base-nova`'s neutral
   `oklch()` palette, `base-rhea`'s `theme-blue`, or raw Tailwind classes like `bg-zinc-100`,
   `text-neutral-500`, `ring-blue-500`. Ours is a warm paper/ink/navy system. Colour and type are
   taken from `src/app/globals.css` tokens only:
   - surfaces → `--background`, `--card`, `--popover`, `--muted`, `--secondary`
   - text → `--foreground`, `--card-foreground`, `--muted-foreground`
   - lines and inputs → `--border`, `--input`, `--diagram`
   - action → `--primary`, `--primary-hover`, `--primary-foreground`, `--accent`
   - status → `--destructive`, `--success`, `--warning`
   - focus → `--ring`; links → `--link`, `--link-hover`
   - data → `--chart-1` … `--chart-5` (already defined in both themes)
   - effects → `--overlay`, `--surface-*`
   Strip the snippet's colour completely, then re-derive the same *intent* (a tinted card, a soft
   border, a warm glow) from our tokens. Check contrast in **both** themes, at body and UI sizes,
   before keeping it. A snippet that only works in light mode is not finished.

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
| `feedback/` | Dialogs, alerts, confirmations, toasts, hover cards, empty and error states |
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

- **Privacy or secrets (rank 1):** exposes a phone number, personal email, home address, real
  private data inside a mockup, API key or token.
- **Honesty (rank 2):** invents metrics, testimonials, clients or claims, or changes the copy to say
  something untrue.
- **Accessibility and motion safety (rank 3):** hides content from crawlers or no-JS users, ignores
  `prefers-reduced-motion`, traps focus, cannot be operated by keyboard, scroll-jacks, or causes
  layout shift.
- **Correctness (rank 3):** it does not compile, has duplicate ids, renders empty server HTML, or
  leaks memory because cleanup is missing.

Everything else is a matter of taste now. A snippet that fails only because it uses a gradient, a
loop or a bold colour is filed as **reference only**, with any real defects noted.

Rejection is not deletion. A rejected file keeps the full source, the exact rule it breaks, and any
technical defects found, so the same idea is answered once instead of re-argued every month.

## Index

| Snippet | Category | Source | Status |
|---|---|---|---|
| [Grainient](backgrounds/grainient.md) | backgrounds | React Bits (reactbits.dev) | adapted — `src/components/background/grainient.tsx` + `site-background.tsx`; mirrored per-theme palettes in `src/lib/background-presets.ts` |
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
| [Accordion](sections/accordion.md) | sections | shadcn/ui (Base UI variant) | reference only — this project is Radix Nova, so do not add `@base-ui/react`; use `npx shadcn@latest add accordion` |
| [Alert Dialog](feedback/alert-dialog.md) | feedback | shadcn/ui (Base UI variant) | reference only — Radix Nova project: do not add `@base-ui/react`; use `npx shadcn@latest add alert-dialog`; admin destructive actions only |
| [Attachment](forms/attachment.md) | forms | shadcn/ui (Base UI `base-rhea`) | reference only — verify the CLI output against Radix Nova; no fake file names on public pages |
| [Carousel](layout/carousel.md) | layout | shadcn/ui (Base UI variant, Embla) | reference only — needs `embla-carousel-react`; ask first; autoplay needs pause + reduced motion |
| [Chart](charts/chart.md) | charts | shadcn/ui (Base UI variant, Recharts v3) | reference only — needs `recharts`; ask first; real series only + `accessibilityLayer` |
| [Checkbox](forms/checkbox.md) | forms | shadcn/ui (Base UI variant) | reference only — Radix Nova project: use the CLI; label + `aria-invalid`, never colour-only |
| [Combobox](forms/combobox.md) | forms | shadcn/ui (Base UI variant) | reference only — Radix Nova project: use the CLI; real option lists only |
| [Command](nav/command.md) | nav | shadcn/ui (Base UI variant, cmdk) | reference only — needs `cmdk`; ask first; never the only navigation |
| [Data Table](tables/data-table.md) | tables | shadcn/ui (Base UI variant, TanStack v9) | reference only — needs `@tanstack/react-table`; ask first; a guide, not a component |
| [Date Picker](forms/date-picker.md) | forms | shadcn/ui (Base UI variant) | reference only — needs `react-day-picker` + `date-fns`; ask first; rare fit here |
| [Dialog](feedback/dialog.md) | feedback | shadcn/ui (Base UI variant) | reference only — Radix Nova project: use the CLI; not for destructive confirms |
| [Empty](feedback/empty.md) | feedback | shadcn/ui (Base UI variant) | reference only — Radix Nova project: use the CLI; no extra dependency |
| [Field](forms/field.md) | forms | shadcn/ui (Base UI variant) | reference only — **best fit for `/contact` and `/admin`**; `FieldError` accepts Zod issues |
| [Hover Card](feedback/hover-card.md) | feedback | shadcn/ui (Base UI variant) | reference only — keyboard/focus reachable, never hover-only content |
| [TechText](text/tech-text.md) | text | React Bits (reactbits.dev) | reference only — canvas-only text + pointer-only; needs real DOM text and a keyboard path |
| [Split Flap Text](text/split-flap-text.md) | text | React Bits (reactbits.dev) | reference only — display-line effect; keep the real text in the DOM |
| [Fold Text](text/fold-text.md) | text | React Bits (reactbits.dev) | reference only — display-line effect; verify reduced-motion final state |
| [Split Text](text/split-text.md) | text | React Bits (reactbits.dev) | reference only — needs `@gsap/react` (ask first); hides text until hydration |
| [Blur Text](text/blur-text.md) | text | React Bits (reactbits.dev) | reference only — renders hidden until in view; render final text first |
| [Circular Text](text/circular-text.md) | text | React Bits (reactbits.dev) | reference only — decorative ring; never the only copy |
| [Text Type](text/text-type.md) | text | React Bits (reactbits.dev) | reference only — empty visible text pre-hydration; needs SSR text |
| [Shuffle](text/shuffle-text.md) | text | React Bits (reactbits.dev) | reference only — needs `@gsap/react` (ask first); hides text until hydration |
| [Shiny Text](text/shiny-text.md) | text | React Bits (reactbits.dev) | reference only — visual only; keep a static fallback |
| [Gradient Text](text/gradient-text.md) | text | React Bits (reactbits.dev) | reference only — visual only; check AA on both themes |
| [Decrypted Text](text/decrypted-text.md) | text | React Bits (reactbits.dev) | reference only — scrambled text is not real content until it resolves; keep it short |
| [True Focus](text/true-focus.md) | text | React Bits (reactbits.dev) | reference only — blur + loop continue under reduced motion; auto mode is pointer-free |
| [Scroll Float](motion/scroll-float.md) | motion | React Bits (reactbits.dev) | reference only — GSAP ScrollTrigger; hardcodes `h2`; needs a Lenis bridge |
| [Scroll Reveal](motion/scroll-reveal.md) | motion | React Bits (reactbits.dev) | reference only — GSAP ScrollTrigger; hardcodes `h2`; `baseOpacity` 0.1 fails contrast |
| [Scrambled Text](text/scrambled-text.md) | text | React Bits (reactbits.dev) | reference only — GSAP SplitText + ScrambleTextPlugin (bundled); still scrambles under reduced motion |
| [Rotating Text](text/rotating-text.md) | text | React Bits (reactbits.dev) | reference only — rotation keeps running under reduced motion; stop on reduce |
| [Count Up](text/count-up.md) | text | React Bits (reactbits.dev) | reference only — honesty risk: animate real `PROFILE.md` numbers only; starts at 0 pre-JS |
| [Animated Content](motion/animated-content.md) | motion | React Bits (reactbits.dev) | adapted — `src/components/motion/animated-content.tsx`; Motion-based safe subset (no GSAP), content-first below-fold arming, re-entry replay, reduced motion, immediate focusin reveal, shared concurrent-reveal scheduler, full cleanup |
| [Click Spark](motion/click-spark.md) | motion | React Bits (reactbits.dev) | reference only — still plays a shortened burst under reduced motion; decoration only, never feedback |
| [Specular Button](buttons/specular-button.md) | buttons | React Bits (reactbits.dev) | reference only — WebGL2 edge light keeps following the cursor under reduced motion; one per view |
| [Option Wheel](forms/option-wheel.md) | forms | React Bits (reactbits.dev) | reference only — non-passive wheel + `preventDefault` traps page scroll; no reduced-motion path; incomplete listbox |
| [Line Sidebar](nav/line-sidebar.md) | nav | React Bits (reactbits.dev) | reference only — items are `li` + `onClick`, not keyboard reachable; no reduced-motion path; rebuild as anchors |
| [Animated List](tables/animated-list.md) | tables | React Bits (reactbits.dev) | reference only — needs `@hugeicons/*` (ask first) or rebuild with `lucide-react`; ships its own hard-coded theme |
| [Magic Bento](layout/magic-bento.md) | layout | React Bits (reactbits.dev) | reference only — strongest style match; built-in cards ship fake metrics and names; intro hides cards pre-JS |
| [Folder](sections/folder.md) | sections | React Bits (reactbits.dev) | reference only — whole component hidden until intro JS; drag is pointer-only; WebGL2 glass is optional |
| [Lanyard](sections/lanyard.md) | sections | React Bits (reactbits.dev) | reference only — needs `three` (ask first); blank with no WebGL, no keyboard path; never put a real ID or contact detail on the card |
| [Dock](nav/dock.md) | nav | React Bits (reactbits.dev) | reference only — strong menu/keyboard wiring; hard-coded theme, `touch-action: none` on the strip, every item tabbable |
| [Gooey Nav](nav/gooey-nav.md) | nav | React Bits (reactbits.dev) | reference only — WebGL2 SDF blobs with a CPU fallback; canvas overhangs by 72px; duplicates the label list |
| [Carousel](sections/carousel.md) | sections | React Bits (reactbits.dev) | reference only — needs hugeicons (replace with `lucide-react`); autoplay has no pause button; wheel hijack |
| [Stepper](forms/stepper.md) | forms | React Bits (reactbits.dev) | reference only — needs hugeicons (replace with `lucide-react`); leaving pane stays focusable; hard-coded theme |
| [Branched Menu](nav/branched-menu.md) | nav | React Bits (reactbits.dev) | reference only — needs hugeicons (replace with `lucide-react`); folded rows stay in the accessibility tree; 55% ink fails contrast |
| [Folder Float](sections/folder-float.md) | sections | React Bits (reactbits.dev) | reference only — needs `matter-js` (ask first); hover open has no focus path; decorates a fake feedback list |
| [Bell Toggle](buttons/bell-toggle.md) | buttons | React Bits (reactbits.dev) | reference only — needs hugeicons (replace with `lucide-react`); on-label claims a subscription that must exist; badge count is unannounced |
| [Call Chip](feedback/call-chip.md) | feedback | React Bits (reactbits.dev) | reference only — needs hugeicons (replace with `lucide-react`); fill is an estimate, not progress; retry has no focus ring |
| [Status Mark](feedback/status-mark.md) | feedback | React Bits (reactbits.dev) | reference only — motion installed; reduced-motion path adds an infinite breathe loop; done label drops to 60% opacity |
| [Comet Dial](forms/comet-dial.md) | forms | React Bits (reactbits.dev) | reference only — motion installed; `role="slider"` on the svg with `touch-action: none`; 44-unit dead centre |
| [Pulse Heart](buttons/pulse-heart.md) | buttons | React Bits (reactbits.dev) | reference only — needs hugeicons (replace with `lucide-react`); a like count without a real store is invented engagement |
| [Spring Check](forms/spring-check.md) | forms | React Bits (reactbits.dev) | reference only — needs hugeicons for the tick (use a local path); done label at 42% opacity; prefer a native checkbox |
| [Peek Rating](forms/peek-rating.md) | forms | React Bits (reactbits.dev) | reference only — needs hugeicons (replace with `lucide-react`); a rating with no real submissions is fake social proof |
| [Hold Button](buttons/hold-button.md) | buttons | React Bits (reactbits.dev) | reference only — no dependencies; press-and-hold is a hard interaction; admin-only destructive use |
| [Terminal](sections/terminal.md) | sections | Magic UI (magicui.design) | reference only — empty body before JS; typing ignores reduced motion; demo command output is invented |
| [Bento Grid](layout/bento-grid.md) | layout | Magic UI (magicui.design) | reference only — needs radix icons (use `lucide-react`); desktop CTA is hover-only; three fixed columns break at 375px |
| [Globe](sections/globe.md) | sections | Magic UI (magicui.design) | reference only — needs `cobe` (ask first); canvas has no name or keyboard path; auto-rotates under reduced motion |
| [Dotted Map](sections/dotted-map.md) | sections | Magic UI (magicui.design) | reference only — needs `svg-dotted-map` (ask first); SMIL pulse ignores reduced motion; 5,000 DOM nodes |
| [Animated Beam](motion/animated-beam.md) | motion | Magic UI (magicui.design) | reference only — infinite Motion loop with no reduced-motion path; svg needs `aria-hidden` |
| [Confetti](motion/confetti.md) | motion | Magic UI (magicui.design) | reference only — needs `canvas-confetti` (ask first); fires on mount; no reduced-motion check |
| [CardFlip](cards/card-flip.md) | cards | Kokonut UI (kokonutui.com) | reference only — strongest a11y wiring in the batch; demo ticket is fabricated; never render a real QR |
| [CardStack](cards/card-stack.md) | cards | Kokonut UI (kokonutui.com) | reference only — strong keyboard/focus model; dialog has no focus trap; demo prints and prices are invented |
| [Apple Activity Card](charts/apple-activity-card.md) | charts | Kokonut UI (kokonutui.com) | reference only — reduce path correct; focusable rings with no action; sample health numbers are invented |
| [WidgetGrid](layout/widget-grid.md) | layout | Kokonut UI (kokonutui.com) | reference only — strongest drag keyboard model; demo analytics are fabricated; `/admin` use only |
| [PageFlip](sections/page-flip.md) | sections | Kokonut UI (kokonutui.com) | reference only — reduce path correct; `touch-none` traps scroll; per-frame React state; demo menu and Lyon address are invented |
| [MetricCard](charts/metric-card.md) | charts | Kokonut UI (kokonutui.com) | reference only — no deps; `role="slider"` on a chart; reduce path correct; demo revenue is fabricated |
| [SpendingRing](charts/spending-ring.md) | charts | Kokonut UI (kokonutui.com) | reference only — no deps; reduce path correct; "same as last month" shows when no change exists; demo budget is invented |
| [SmoothTab](nav/swipe-tabs.md) | nav | Kokonut UI (kokonutui.com) | reference only — strongest tab wiring; reduce still tweens 150 ms; DiceBear sends real names to a third party |
| [FileUpload](forms/file-upload.md) | forms | Kokonut UI (kokonutui.com) | reference only — excellent form a11y; simulated uploads claim "Uploaded" without sending; server must re-validate |
| [AvatarPicker](forms/avatar-picker.md) | forms | Kokonut UI (kokonutui.com) | reference only — faces generated locally (best privacy); choosing mid-spin mixes variants; pointer-only coin |
| [TeamSelector](forms/team-selector.md) | forms | Kokonut UI (kokonutui.com) | reference only — strong spinbutton a11y; DiceBear sends real names; demo members are invented |
| [EmptyState](feedback/empty-state.md) | feedback | Kokonut UI (kokonutui.com) | reference only — Escape commits a rename; fake GitHub import; hover-revealed delete also works on focus |
| [StackedEmptyState](feedback/stacked-empty-state.md) | feedback | Kokonut UI (kokonutui.com) | reference only — server component, CSS-only `motion-safe` motion; title is a `<p>`, not a heading; demo copy is a social product |
| [TypewriterTitle](text/typewriter.md) | text | Kokonut UI (kokonutui.com) | reference only — strong reduce/pause/in-view handling; visible text starts at `opacity: 0`; resume re-await `startDelay` |
| [DynamicText](text/dynamic-text.md) | text | Kokonut UI (kokonutui.com) | reference only — no deps; visible pre-hydration fallback; reduce still fades; animated root width causes layout shift |
| [MarkerText](text/marker-text.md) | text | Kokonut UI (kokonutui.com) | reference only — meaning survives without the drawing (`<mark>`, `<s>`); default export is the demo; raw hex pen colours |
| [PullCord](forms/pull-cord.md) | forms | Kokonut UI (kokonutui.com) | reference only — no deps; hidden `role="switch"` is the a11y path; `touch-none` on the whole card traps scroll; `preventDefault` blocks click-focus |
| [TearButton](buttons/tear-button.md) | buttons | Kokonut UI (kokonutui.com) | reference only — no deps; excellent focus hand-off; `onConfirm` fires before the fall; re-arms a destructive action by default |

Status values: `reference only` (stored, not adapted), `adapted` (rebuilt in `src/`, note where),
`rejected` (kept for the record, with the reason).
