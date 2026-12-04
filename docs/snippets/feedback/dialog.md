---
title: Dialog
description: A window overlaid on either the primary window or another dialog window, rendering the content underneath inert.
featured: true
base: base
component: true
links:
  doc: https://base-ui.com/react/components/dialog
  api: https://base-ui.com/react/components/dialog#api-reference
---

<ComponentPreview
  styleName="base-nova"
  name="dialog-demo"
  description="A dialog for editing profile details."
/>

## Installation

<CodeTabs>

<TabsList>
  <TabsTrigger value="cli">Command</TabsTrigger>
  <TabsTrigger value="manual">Manual</TabsTrigger>
</TabsList>
<TabsContent value="cli">

```bash
npx shadcn@latest add dialog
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
  name="dialog"
  title="components/ui/dialog.tsx"
  styleName="base-nova"
/>

<Step>Update the import paths to match your project setup.</Step>

</Steps>

</TabsContent>

</CodeTabs>

## Usage

```tsx showLineNumbers
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
```

```tsx showLineNumbers
<Dialog>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Are you absolutely sure?</DialogTitle>
      <DialogDescription>
        This action cannot be undone. This will permanently delete your account
        and remove your data from our servers.
      </DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>
```

## Composition

Use the following composition to build a `Dialog`:

```text
Dialog
├── DialogTrigger
└── DialogContent
    ├── DialogHeader
    │   ├── DialogTitle
    │   └── DialogDescription
    └── DialogFooter
```

## Custom Close Button

Replace the default close control with your own button.

<ComponentPreview styleName="base-nova" name="dialog-close-button" />

## No Close Button

Use `showCloseButton={false}` to hide the close button.

<ComponentPreview styleName="base-nova" name="dialog-no-close-button" />

## Sticky Footer

Keep actions visible while the content scrolls.

<ComponentPreview styleName="base-nova" name="dialog-sticky-footer" />

## Scrollable Content

Long content can scroll while the header stays in view.

<ComponentPreview styleName="base-nova" name="dialog-scrollable-content" />

## RTL

To enable RTL support in shadcn/ui, see the [RTL configuration guide](/docs/rtl).

<ComponentPreview styleName="base-nova" name="dialog-rtl" direction="rtl" />

## API Reference

See the [Base UI](https://base-ui.com/react/components/dialog#api-reference) documentation for more information.

---

## Notes for this project

- **Source:** shadcn/ui docs, Dialog (Base UI variant), https://ui.shadcn.com/docs/components/dialog.
  API reference: https://base-ui.com/react/components/dialog. Retrieved 2026-12-04.
- **Status:** reference only. Nothing in `docs/` is imported by the app.
- **Style/base mismatch.** `base-nova` under `base: base`; this project is Radix Nova
  (`radix-nova`). Do not install `@base-ui/react`. Use `npx shadcn@latest add dialog` and review
  the Radix output.
- **API differs between bases.** Base UI uses a `render` prop on the trigger; Radix uses `asChild`.
  Do not copy the usage block verbatim.
- **Dialog vs Alert Dialog.** A dialog is for content the user chose to open (a case-study
  preview, a full-size screenshot, a short bio). An alert dialog is for an interruption that needs
  a decision (`feedback/alert-dialog.md`). Do not use this page's "Are you absolutely sure?"
  example for that — it is the wrong role.
- **Accessibility (rank 3).** Every dialog needs a `DialogTitle`; a description is strongly
  preferred so screen readers get context. The primitive handles the focus trap, Escape and focus
  return — do not override it. Body scroll lock must not jump the page. `showCloseButton={false}`
  is only acceptable when there is another obvious, keyboard-reachable way to close.
- **Motion safety (rank 3).** Overlay fade and content scale collapse under
  `prefers-reduced-motion: reduce`; never animate layout properties.
- **Privacy (rank 1).** No real email, name, message or CV content in a demo dialog or screenshot.
- **Honesty (rank 2).** Never paste the "delete your account" copy. Write what actually happens.
- **Fit on this portfolio.** Useful for an enlarged project screenshot on `/projects/[slug]`, a
  resume preview on `/experience`, or the mobile nav drawer if a full-screen pattern is wanted.
  Keep it out of the main reading flow.
