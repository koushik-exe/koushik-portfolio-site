---
title: Command
description: Command menu for search and quick actions.
base: base
component: true
links:
  doc: https://github.com/dip/cmdk
---

<ComponentPreview
  styleName="base-nova"
  name="command-demo"
  align="start"
  previewClassName="h-[24.5rem]"
/>

## About

The `<Command />` component uses the [`cmdk`](https://github.com/dip/cmdk) component by [Dip](https://www.dip.org/).

## Installation

<CodeTabs>

<TabsList>
  <TabsTrigger value="cli">Command</TabsTrigger>
  <TabsTrigger value="manual">Manual</TabsTrigger>
</TabsList>
<TabsContent value="cli">

```bash
npx shadcn@latest add command
```

</TabsContent>
<TabsContent value="manual">

<Steps className="mb-0 pt-2">

<Step>Install the following dependencies:</Step>

```bash
npm install cmdk
```

<Step>Copy and paste the following code into your project.</Step>

<ComponentSource
  name="command"
  title="components/ui/command.tsx"
  styleName="base-nova"
/>

<Step>Update the import paths to match your project setup.</Step>

</Steps>

</TabsContent>

</CodeTabs>

## Usage

```tsx showLineNumbers
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
```

```tsx showLineNumbers
<Command className="max-w-sm rounded-lg border">
  <CommandInput placeholder="Type a command or search..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem>Calendar</CommandItem>
      <CommandItem>Search Emoji</CommandItem>
      <CommandItem>Calculator</CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Settings">
      <CommandItem>Profile</CommandItem>
      <CommandItem>Billing</CommandItem>
      <CommandItem>Settings</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

## Composition

Use the following composition to build a `Command`:

```text
Command
├── CommandInput
└── CommandList
    ├── CommandEmpty
    ├── CommandGroup
    │   ├── CommandItem
    │   └── CommandItem
    ├── CommandSeparator
    └── CommandGroup
        ├── CommandItem
        └── CommandItem
```

## Basic

A simple command menu in a dialog.

<ComponentPreview styleName="base-nova" name="command-basic" />

## Shortcuts

<ComponentPreview styleName="base-nova" name="command-shortcuts" />

## Groups

A command menu with groups, icons and separators.

<ComponentPreview styleName="base-nova" name="command-groups" />

## Scrollable

Scrollable command menu with multiple items.

<ComponentPreview styleName="base-nova" name="command-scrollable" />

## RTL

To enable RTL support in shadcn/ui, see the [RTL configuration guide](/docs/rtl).

<ComponentPreview
  styleName="base-nova"
  name="command-rtl"
  direction="rtl"
  align="start"
  previewClassName="h-[24.5rem]"
/>

## API Reference

See the [cmdk](https://github.com/dip/cmdk) documentation for more information.

---

## Notes for this project

- **Source:** shadcn/ui docs, Command (Base UI variant), https://ui.shadcn.com/docs/components/command.
  Underlying library: https://github.com/dip/cmdk. Retrieved 2026-12-04.
- **Status:** reference only. Nothing in `docs/` is imported by the app.
- **New dependency, ask first.** Needs `cmdk`, which is not installed. Note the upstream repo linked
  in this page is a fork (`dip/cmdk`); the package the CLI installs is the standard `cmdk`.
- **Style/base mismatch.** `base-nova` under `base: base`; this project is Radix Nova
  (`radix-nova`). Use `npx shadcn@latest add command` and review the generated file.
- **Accessibility (rank 3).** `cmdk` handles the combobox/listbox roles and arrow keys. Keep the
  dialog title and description so the overlay has an accessible name, close on Escape, return focus
  to the trigger, and keep a visible shortcut hint. Do not rely on the keyboard shortcut alone —
  there must be a clickable trigger.
- **Motion safety (rank 3).** The command palette fade/scale collapses under
  `prefers-reduced-motion: reduce`.
- **Does not replace navigation.** The site nav must stay a normal set of links in the HTML; the
  command menu is an extra, never the only way to reach a page.
- **Honesty (rank 2).** The demo items (Calendar, Billing, Settings) are invented. List only real
  pages, real projects and real posts from `PROFILE.md`.
- **Fit on this portfolio.** A `⌘K` palette that jumps to `/projects`, `/experience`, `/blog` and
  individual case studies is a good fit and cheap. Keep it lazy-loaded in its own client island,
  never in the shared layout.
