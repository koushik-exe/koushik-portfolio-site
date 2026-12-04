---
title: Hover Card
description: For sighted users to preview content available behind a link.
base: base
component: true
links:
  doc: https://base-ui.com/react/components/hover-card
  api: https://base-ui.com/react/components/hover-card#api-reference
---

<ComponentPreview
  styleName="base-nova"
  name="hover-card-demo"
  previewClassName="h-80"
/>

## Installation

<CodeTabs>

<TabsList>
  <TabsTrigger value="cli">Command</TabsTrigger>
  <TabsTrigger value="manual">Manual</TabsTrigger>
</TabsList>
<TabsContent value="cli">

```bash
npx shadcn@latest add hover-card
```

</TabsContent>
<TabsContent value="manual">

<Steps className="mb-0 pt-2">

<Step>Install the following dependencies:</Step>

```bash
npm install @base-ui/react
```

<Step>Copy and paste the following code into your project.</Step>

<ComponentSource
  name="hover-card"
  title="components/ui/hover-card.tsx"
  styleName="base-nova"
/>

<Step>Update the import paths to match your project setup.</Step>

</Steps>

</TabsContent>

</CodeTabs>

## Usage

```tsx showLineNumbers
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
```

```tsx showLineNumbers
<HoverCard>
  <HoverCardTrigger>Hover</HoverCardTrigger>
  <HoverCardContent>
    The React Framework – created and maintained by @vercel.
  </HoverCardContent>
</HoverCard>
```

## Composition

Use the following composition to build a `HoverCard`:

```text
HoverCard
├── HoverCardTrigger
└── HoverCardContent
```

## Trigger Delays

Use `delay` and `closeDelay` on the trigger to control when the card opens and
closes.

```tsx showLineNumbers
<HoverCard>
  <HoverCardTrigger delay={100} closeDelay={200}>
    Hover
  </HoverCardTrigger>
  <HoverCardContent>Content</HoverCardContent>
</HoverCard>
```

## Positioning

Use the `side` and `align` props on `HoverCardContent` to control placement.

```tsx showLineNumbers
<HoverCard>
  <HoverCardTrigger>Hover</HoverCardTrigger>
  <HoverCardContent side="top" align="start">
    Content
  </HoverCardContent>
</HoverCard>
```

## Basic

<ComponentPreview
  styleName="base-nova"
  name="hover-card-demo"
  previewClassName="h-80"
/>

## Sides

<ComponentPreview
  styleName="base-nova"
  name="hover-card-sides"
  previewClassName="h-[22rem]"
/>

## RTL

To enable RTL support in shadcn/ui, see the [RTL configuration guide](/docs/rtl).

<ComponentPreview
  styleName="base-nova"
  name="hover-card-rtl"
  direction="rtl"
  previewClassName="h-80"
/>

## API Reference

See the [Base UI](https://base-ui.com/react/components/hover-card#api-reference) documentation for more information.

---

## Notes for this project

- **Source:** shadcn/ui docs, Hover Card (Base UI variant),
  https://ui.shadcn.com/docs/components/hover-card. API reference:
  https://base-ui.com/react/components/hover-card. Retrieved 2026-12-04.
- **Status:** reference only. Nothing in `docs/` is imported by the app.
- **Style/base mismatch.** `base-nova` under `base: base`; this project is Radix Nova
  (`radix-nova`). Do not install `@base-ui/react`. Use `npx shadcn@latest add hover-card`.
- **API differs between bases.** `delay` / `closeDelay` on the trigger are Base UI props; the
  Radix version uses `openDelay` / `closeDelay` on the root. Follow the generated file.
- **Accessibility (rank 3).** This component is explicitly "for sighted users". Anything inside
  the card must also exist somewhere reachable without hover: the link target must be a real,
  focusable link, and the preview must open on keyboard focus, not hover only. Never put
  information in a hover card that appears nowhere else. Do not make the card itself interactive
  content that cannot be reached.
- **Touch devices have no hover.** If the preview matters, it needs a click/tap alternative or it
  must not matter. Do not rely on it for navigation or contact details.
- **Motion safety (rank 3).** The open/close fade collapses under
  `prefers-reduced-motion: reduce`; no layout-shift animation.
- **Privacy (rank 1).** Never put a personal email, phone number or real private data in a hover
  card preview. Contact email comes only from `CONTACT_EMAIL`.
- **Honesty (rank 2).** The demo (`The React Framework – created and maintained by @vercel`) is
  copied text and must not appear. A hover card on this site should show a real short project
  summary or a real skill definition from `PROFILE.md`.
- **Fit on this portfolio.** Reasonable on `/projects` to preview a case study on hover/focus of a
  project title, and on `/experience` for tool definitions. Optional; the link must stand on its
  own without it.
