---
title: Checkbox
description: A control that allows the user to toggle between checked and not checked.
base: base
component: true
links:
  doc: https://base-ui.com/react/components/checkbox
  api: https://base-ui.com/react/components/checkbox#api-reference
---

<ComponentPreview
  styleName="base-nova"
  name="checkbox-demo"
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
npx shadcn@latest add checkbox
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
  name="checkbox"
  title="components/ui/checkbox.tsx"
  styleName="base-nova"
/>

<Step>Update the import paths to match your project setup.</Step>

</Steps>

</TabsContent>

</CodeTabs>

## Usage

```tsx
import { Checkbox } from "@/components/ui/checkbox"
```

```tsx
<Checkbox />
```

## Checked State

Use `defaultChecked` for uncontrolled checkboxes, or `checked` and
`onCheckedChange` to control the state.

```tsx showLineNumbers
import * as React from "react"

export function Example() {
  const [checked, setChecked] = React.useState(false)

  return <Checkbox checked={checked} onCheckedChange={setChecked} />
}
```

## Invalid State

Set `aria-invalid` on the checkbox and `data-invalid` on the field wrapper to
show the invalid styles.

<ComponentPreview styleName="base-nova" name="checkbox-invalid" />

## Basic

Pair the checkbox with `Field` and `FieldLabel` for proper layout and labeling.

<ComponentPreview styleName="base-nova" name="checkbox-basic" />

## Description

Use `FieldContent` and `FieldDescription` for helper text.

<ComponentPreview styleName="base-nova" name="checkbox-description" />

## Disabled

Use the `disabled` prop to prevent interaction and add the `data-disabled` attribute to the `<Field>` component for disabled styles.

<ComponentPreview styleName="base-nova" name="checkbox-disabled" />

## Group

Use multiple fields to create a checkbox list.

<ComponentPreview styleName="base-nova" name="checkbox-group" />

## Table

<ComponentPreview
  styleName="base-nova"
  name="checkbox-table"
  previewClassName="p-4 md:p-8"
/>

## RTL

To enable RTL support in shadcn/ui, see the [RTL configuration guide](/docs/rtl).

<ComponentPreview
  styleName="base-nova"
  name="checkbox-rtl"
  direction="rtl"
  previewClassName="h-80"
/>

## API Reference

See the [Base UI](https://base-ui.com/react/components/checkbox#api-reference) documentation for more information.

---

## Notes for this project

- **Source:** shadcn/ui docs, Checkbox (Base UI variant), https://ui.shadcn.com/docs/components/checkbox. API reference: https://base-ui.com/react/components/checkbox. Retrieved 2026-12-04.
- **Status:** reference only. Nothing in `docs/` is imported by the app.
- **Style/base mismatch.** `base-nova` under `base: base`; this project is Radix Nova
  (`radix-nova`). Do not install `@base-ui/react`; use `npx shadcn@latest add checkbox` and inspect
  the Radix output before keeping it.
- **API note.** `checked` + `onCheckedChange` exists in both bases, but check the generated file;
  the `Field` / `FieldLabel` helpers in this page may not exist in the project yet.
- **Accessibility (rank 3).** Always pair the box with a real `<label>` (or `FieldLabel` with the
  correct `htmlFor`) so clicking the text toggles it. Keep a visible focus ring, use `aria-invalid`
  plus an error message for invalid state, and never signal checked/error by colour alone. For a
  group, use a `fieldset` + `legend`, not a bare `div` of checkboxes.
- **Target size.** The visual box is small; make sure the label or row gives a comfortable touch
  target (about 44px) at mobile widths.
- **Forms.** Use it with the shared Zod schema and react-hook-form. The public contact form has
  exactly three fields (name, email, message), so it does not need a checkbox unless a real consent
  requirement is added. Do not add a marketing opt-in that does not exist.
- **Privacy (rank 1).** Do not collect extra data "because there is a checkbox". If a consent box is
  ever added, its wording must be true and the data use must match it.
- **Motion safety (rank 3).** Any check/tick animation collapses under
  `prefers-reduced-motion: reduce`.
- **Fit on this portfolio.** Best for admin filters, table row selection and settings. It is not a
  decorative element for public pages.
