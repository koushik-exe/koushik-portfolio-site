---
title: Date Picker
description: A date picker component with range and presets.
base: base
component: true
---

<ComponentPreview styleName="base-nova" name="date-picker-demo" />

## Installation

The Date Picker is built using a composition of the `<Popover />` and the `<Calendar />` components.

See installation instructions for the [Popover](/docs/components/base/popover#installation) and the [Calendar](/docs/components/base/calendar#installation) components.

## Usage

```tsx showLineNumbers title="components/example-date-picker.tsx"
"use client"

import * as React from "react"
import { cn } from "cn"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function DatePickerDemo() {
  const [date, setDate] = React.useState<Date>()

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            data-empty={!date}
            className="justify-start text-left font-normal data-[empty=true]:text-muted-foreground"
          />
        }
      >
        <CalendarIcon />
        {date ? format(date, "PPP") : <span>Pick a date</span>}
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar mode="single" selected={date} onSelect={setDate} />
      </PopoverContent>
    </Popover>
  )
}
```

See the [React DayPicker](https://react-day-picker.js.org) documentation for more information.

## Composition

A date picker is built from `Popover` and `Calendar` (there is no `DatePicker` root component):

```text
Popover
├── PopoverTrigger
└── PopoverContent
    └── Calendar
```

## Basic

A basic date picker component.

<ComponentPreview styleName="base-nova" name="date-picker-basic" />

## Range Picker

A date picker component for selecting a range of dates.

<ComponentPreview styleName="base-nova" name="date-picker-range" />

## Date of Birth

A date picker component for selecting a date of birth. This component includes a dropdown caption layout for date and month selection.

<ComponentPreview styleName="base-nova" name="date-picker-dob" />

## Input

A date picker component with an input field for selecting a date.

<ComponentPreview styleName="base-nova" name="date-picker-input" />

## Time Picker

A date picker component with a time input field for selecting a time.

<ComponentPreview styleName="base-nova" name="date-picker-time" />

## Natural Language Picker

This component uses the `chrono-node` library to parse natural language dates.

<ComponentPreview styleName="base-nova" name="date-picker-natural-language" />

## RTL

To enable RTL support in shadcn/ui, see the [RTL configuration guide](/docs/rtl).

<ComponentPreview
  styleName="base-nova"
  name="date-picker-rtl"
  direction="rtl"
/>

---

## Notes for this project

- **Source:** shadcn/ui docs, Date Picker (Base UI variant), https://ui.shadcn.com/docs/components/date-picker.
  Built on Popover + Calendar; see https://react-day-picker.js.org. Retrieved 2026-12-04.
- **Status:** reference only. Nothing in `docs/` is imported by the app.
- **Not a single component.** There is no `date-picker` item to add. You need `popover` and
  `calendar` first, then compose them.
- **New dependencies, ask first.** It needs `react-day-picker` (via the `calendar` component) and
  `date-fns` for `format`. Neither is installed.
- **Import bug in the source.** The example imports `cn` from `"cn"`. In this project it is
  `@/lib/utils`. Do not copy that line.
- **Style/base mismatch.** `base-nova` under `base: base`; this project is Radix Nova
  (`radix-nova`). The `render={<Button />}` trigger prop is Base UI; Radix uses `asChild`. Follow
  the generated files.
- **Accessibility (rank 3).** The trigger must be a real button with a readable value, the calendar
  grid must be keyboard navigable (arrows, Page Up/Down, Home/End), the selected day must be
  announced, and the popover must close on Escape and return focus to the trigger. If a plain text
  input would do, prefer it — a date picker is heavier for keyboard and screen-reader users.
- **Motion safety (rank 3).** Popover transition collapses under `prefers-reduced-motion: reduce`.
- **Honesty (rank 2).** No fake "available from" dates, booking windows or availability claims
  unless they are real.
- **Fit on this portfolio.** Almost none. This is a recruiter-facing portfolio, not a booking site.
  Realistic uses are `/admin` filtering by publish date, or a real "employment period" picker. Do
  not add it to the contact form.
