# Dotted Map

- **Category:** sections
- **Source:** Magic UI — <https://magicui.design> (component: Dotted Map)
- **Collection:** Magic UI (magicui.design)
- **Stored:** 2026-12-05
- **Dependencies:** `svg-dotted-map` — **not installed** (ask first)
- **Status:** reference only — stored, not rebuilt in `src/` yet.

A dotted world map drawn as pure SVG. `svg-dotted-map` samples the landmasses into a few
thousand points, which are rendered as small circles with an optional per-row stagger; markers take
latitude/longitude pairs and can pulse, with a render prop for custom overlays.

## Props

| Prop                  | Type                  | Default     | Description                                                    |
| --------------------- | --------------------- | ----------- | -------------------------------------------------------------- |
| `width`               | `number`              | `150`       | Width of the SVG map.                                          |
| `height`              | `number`              | `75`        | Height of the SVG map.                                         |
| `mapSamples`          | `number`              | `5000`      | Number of sample points for map generation.                    |
| `markers`             | `Marker[]`            | `[]`        | Array of markers to display on the map.                        |
| `dotColor`            | `string`              | `undefined` | Color of the map dots (uses currentColor if not set).          |
| `markerColor`         | `string`              | `"#FF6900"` | Color of the markers.                                          |
| `dotRadius`           | `number`              | `0.2`       | Radius of the map dots.                                        |
| `stagger`             | `boolean`             | `true`      | Whether to stagger dots in alternating rows for visual effect. |
| `pulse`               | `boolean`             | `false`     | Enables built-in pulse animation for markers.                  |
| `renderMarkerOverlay` | `(args) => ReactNode` | `undefined` | Custom render function for marker overlays.                    |
| `className`           | `string`              | `undefined` | Additional class names applied to the SVG.                     |
| `style`               | `React.CSSProperties` | `undefined` | Inline styles merged into the SVG.                             |

## Types

### Marker

```tsx
export interface Marker {
  lat: number
  lng: number
  size?: number
  pulse?: boolean
}
```

Set `pulse` on `DottedMap` to animate all markers (and use `marker.pulse = false` to opt out per marker). Without the `pulse` prop, only markers with `marker.pulse = true` will pulse.

The `DottedMap` component supports generic types, allowing you to extend the `Marker` interface with custom properties:

```tsx
import type { TCountryCode } from "countries-list"

type CountryCode = Lowercase<TCountryCode>

type MyMarker = Marker & {
  overlay: {
    countryCode: CountryCode
    label: string
  }
}
;<DottedMap<MyMarker> markers={markers} />
```

## Source code

```tsx
import * as React from "react"
import { createMap } from "svg-dotted-map"

import { cn } from "@/lib/utils"

export interface Marker {
  lat: number
  lng: number
  size?: number
  pulse?: boolean
}

/** addMarkers returns markers with lat/lng removed; only x, y and other props (e.g. size) remain */
type MapMarker<M extends Marker> = Omit<M, "lat" | "lng"> & {
  x: number
  y: number
}

export interface DottedMapProps<
  M extends Marker = Marker,
> extends React.SVGProps<SVGSVGElement> {
  width?: number
  height?: number
  mapSamples?: number
  markers?: M[]
  dotColor?: string
  markerColor?: string
  dotRadius?: number
  stagger?: boolean
  pulse?: boolean

  renderMarkerOverlay?: (args: {
    marker: MapMarker<M>
    index: number
    x: number
    y: number
    r: number
  }) => React.ReactNode
}

export function DottedMap<M extends Marker = Marker>({
  width = 150,
  height = 75,
  mapSamples = 5000,
  markers = [],
  dotColor = "currentColor",
  markerColor = "#FF6900",
  dotRadius = 0.2,
  stagger = true,
  pulse = false,
  renderMarkerOverlay,
  className,
  style,
  ...svgProps
}: DottedMapProps<M>) {
  const { points, addMarkers } = React.useMemo(
    () => createMap({ width, height, mapSamples }),
    [width, height, mapSamples]
  )
  const processedMarkers = addMarkers(markers)

  // Compute stagger helpers in a single, simple pass
  const { xStep, yToRowIndex } = React.useMemo(() => {
    const sorted = [...points].sort((a, b) => a.y - b.y || a.x - b.x)
    const rowMap = new Map<number, number>()
    let step = 0
    let prevY = Number.NaN
    let prevXInRow = Number.NaN

    for (const p of sorted) {
      if (p.y !== prevY) {
        // new row
        prevY = p.y
        prevXInRow = Number.NaN
        if (!rowMap.has(p.y)) rowMap.set(p.y, rowMap.size)
      }
      if (!Number.isNaN(prevXInRow)) {
        const delta = p.x - prevXInRow
        if (delta > 0) step = step === 0 ? delta : Math.min(step, delta)
      }
      prevXInRow = p.x
    }

    return { xStep: step || 1, yToRowIndex: rowMap }
  }, [points])

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("text-gray-500 dark:text-gray-500", className)}
      style={{ width: "100%", height: "100%", ...style }}
      {...svgProps}
    >
      {points.map((point, index) => {
        const rowIndex = yToRowIndex.get(point.y) ?? 0
        const offsetX = stagger && rowIndex % 2 === 1 ? xStep / 2 : 0
        return (
          <circle
            cx={point.x + offsetX}
            cy={point.y}
            r={dotRadius}
            fill={dotColor}
            key={`${point.x}-${point.y}-${index}`}
          />
        )
      })}

      {processedMarkers.map((marker, index) => {
        const rowIndex = yToRowIndex.get(marker.y) ?? 0
        const offsetX = stagger && rowIndex % 2 === 1 ? xStep / 2 : 0

        const x = marker.x + offsetX
        const y = marker.y
        const r = marker.size ?? dotRadius
        const shouldPulse = pulse
          ? marker.pulse !== false
          : marker.pulse === true
        const pulseTo = r * 2.8

        return (
          <g key={`${marker.x}-${marker.y}-${index}`}>
            <circle cx={x} cy={y} r={r} fill={markerColor} />

            {shouldPulse ? (
              <g pointerEvents="none">
                <circle
                  cx={x}
                  cy={y}
                  r={r}
                  fill="none"
                  stroke={markerColor}
                  strokeOpacity={1}
                  strokeWidth={0.35}
                >
                  <animate
                    attributeName="r"
                    values={`${r};${pulseTo}`}
                    dur="1.4s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="1;0"
                    dur="1.4s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle
                  cx={x}
                  cy={y}
                  r={r}
                  fill="none"
                  stroke={markerColor}
                  strokeOpacity={0.9}
                  strokeWidth={0.3}
                >
                  <animate
                    attributeName="r"
                    values={`${r};${pulseTo}`}
                    dur="1.4s"
                    begin="0.7s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.9;0"
                    dur="1.4s"
                    begin="0.7s"
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            ) : null}

            {renderMarkerOverlay?.({
              marker: { ...marker, x, y },
              index,
              x,
              y,
              r,
            })}
          </g>
        )
      })}
    </svg>
  )
}

```

## Component CSS

No CSS file. All styling is Tailwind utility classes in the source. The demo's hard-coded
`zinc`/`neutral` palette, raw `rgb(...)` shadows and colour literals must be re-derived from the
theme tokens before this is rebuilt.

## Notes for this project

Dependencies: `svg-dotted-map` is **not installed** (small, pure JS — still ask first). Everything
else is React and SVG.

Good fits: a light "places I have worked or studied" band on `/about`, or a decorative divider on
`/contact`. Not a "global clients" map unless those clients are real and public.

Before it could ship here:

1. **Rank 3 — the pulse ignores reduced motion.** `pulse` renders SMIL `<animate repeatCount="indefinite">`,
   which cannot be disabled by a CSS media query. Under `prefers-reduced-motion: reduce` the markers
   must be rendered static; branch on `matchMedia` and drop the `<animate>` nodes.
2. **Rank 3 — 5,000 circles is 5,000 DOM nodes.** One map is already heavy on a low-end phone.
   Lower `mapSamples` to roughly 800–1,500, or precompute a single `<path>` for the dots.
3. **Rank 3 — no accessible name.** The SVG has no `role` and no title. If the map conveys
   information, give it `role="img"` and a title; if not, mark it `aria-hidden`.
4. **Rank 3 — `renderMarkerOverlay` can inject anything into the SVG.** Keep overlays to `<text>`
   with real labels, and make sure they do not overlap at small sizes.
5. **Rank 3 — marker labels are not announced.** Coordinates alone are meaningless to a screen
   reader; the text alternative must name the places, not list latitudes.
6. **Rank 2 — the demo markers are real coordinates** (Seoul and others) with no relation to the
   profile. Every marker must be a place that is genuinely part of the story.
7. **Rank 1 — precise coordinates can identify a home.** Use city-level only if it is already
   public; never a residence or a workplace that is not published.
8. **Theme.** The root hard-codes `text-gray-500` and the marker default is `#FF6900`. Map the dots
   to `--muted-foreground` and the marker to `--primary`/`--accent`.
9. **Layout.** The component is `width: 100%; height: 100%` inside whatever box you give it, so the
   caller must set an aspect ratio (the demo uses a 400px-tall rounded container). At 375px the map
   gets small; markers of `size: 2.8` are still legible, labels are not.
