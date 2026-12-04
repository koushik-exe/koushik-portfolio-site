---
title: Accordion
description: A vertically stacked set of interactive headings that each reveal a section of content.
base: base
component: true
links:
  doc: https://base-ui.com/react/components/accordion
  api: https://base-ui.com/react/components/accordion#api-reference
---

<ComponentPreview
  styleName="base-nova"
  name="accordion-demo"
  align="start"
  previewClassName="*:data-[slot=accordion]:max-w-sm h-[300px]"
/>

## Installation

<CodeTabs>

<TabsList>
  <TabsTrigger value="cli">Command</TabsTrigger>
  <TabsTrigger value="manual">Manual</TabsTrigger>
</TabsList>

<TabsContent value="cli">

```bash
npx shadcn@latest add accordion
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
  name="accordion"
  title="components/ui/accordion.tsx"
  styleName="base-nova"
/>

<Step>Update the import paths to match your project setup.</Step>

</Steps>

</TabsContent>

</CodeTabs>

## Usage

```tsx showLineNumbers
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
```

```tsx showLineNumbers
<Accordion defaultValue={["item-1"]}>
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>
      Yes. It adheres to the WAI-ARIA design pattern.
    </AccordionContent>
  </AccordionItem>
</Accordion>
```

## Composition

Use the following composition to build an `Accordion`:

```text
Accordion
├── AccordionItem
│   ├── AccordionTrigger
│   └── AccordionContent
└── AccordionItem
    ├── AccordionTrigger
    └── AccordionContent
```

## Basic

A basic accordion that shows one item at a time. The first item is open by default.

<ComponentPreview
  styleName="base-nova"
  name="accordion-basic"
  align="start"
  previewClassName="*:data-[slot=accordion]:max-w-sm h-[300px]"
/>

## Multiple

Use the `multiple` prop to allow multiple items to be open at the same time.

<ComponentPreview
  styleName="base-nova"
  name="accordion-multiple"
  align="start"
  previewClassName="*:data-[slot=accordion]:max-w-sm h-[450px]"
/>

## Disabled

Use the `disabled` prop on `AccordionItem` to disable individual items.

<ComponentPreview
  styleName="base-nova"
  name="accordion-disabled"
  align="start"
  previewClassName="*:data-[slot=accordion]:max-w-sm h-[300px]"
/>

## Borders

Add `border` to the `Accordion` and `border-b last:border-b-0` to the `AccordionItem` to add borders to the items.

<ComponentPreview
  styleName="base-nova"
  name="accordion-borders"
  align="start"
  previewClassName="*:data-[slot=accordion]:max-w-sm h-[300px]"
/>

## Card

Wrap the `Accordion` in a `Card` component.

<ComponentPreview
  styleName="base-nova"
  name="accordion-card"
  align="start"
  previewClassName="*:data-[slot=accordion]:max-w-sm h-[435px]"
/>

## RTL

To enable RTL support in shadcn/ui, see the [RTL configuration guide](/docs/rtl).

<ComponentPreview
  styleName="base-nova"
  name="accordion-rtl"
  align="start"
  direction="rtl"
/>

## API Reference

See the [Base UI](https://base-ui.com/react/components/accordion#api-reference) documentation for more information.

---

## Notes for this project

- **Source:** shadcn/ui docs, Accordion (Base UI variant), https://ui.shadcn.com/docs/components/accordion. API reference: https://base-ui.com/react/components/accordion#api-reference. Retrieved 2026-12-04.
- **Status:** reference only. Nothing in `docs/` is imported by the app.
- **Wrong base for this repo.** This page is the Base UI variant (`base: base`) and its manual
  install adds `@base-ui/react`. This project runs shadcn's Radix Nova preset (`radix-nova`) with
  `radix-ui`, so **do not install `@base-ui/react`**. Add the component with
  `npx shadcn@latest add accordion` and review the generated file; the Radix output is the one that
  matches this project.
- **API differs between bases.** The Base UI example uses `defaultValue={["item-1"]}`. The Radix
  version typically uses `type="single" collapsible` with a string `defaultValue`, or `type="multiple"`.
  Do not copy the usage block verbatim; follow the generated Radix file.
- **Accessibility (rank 3).** The trigger is a real button and the primitive manages `aria-expanded`
  and keyboard behaviour. Keep focus visible, keep the trigger text descriptive, and keep the panel
  content in the HTML. Collapsed panels are hidden by the primitive, not by withholding content from
  the page.
- **Motion safety (rank 3).** shadcn/Radix animates the panel height through a CSS variable. That
  expansion is intended, not layout-shift animation, but reduce or remove the transition under
  `prefers-reduced-motion: reduce` and keep CLS under 0.1.
- **Copy.** Replace the demo text ("Is it accessible?") with real content from `PROFILE.md`. Honesty
  rank 2 applies to anything placed inside a panel.
- **Good fits on this portfolio:** FAQ blocks, long project sections on `/projects/[slug]`, and
  expandable entries on `/experience`. A page can use the plain bordered or card treatment; rank 4
  allows any styling.
