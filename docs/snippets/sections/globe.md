# Globe

- **Category:** sections
- **Source:** Magic UI — <https://magicui.design> (component: Globe)
- **Collection:** Magic UI (magicui.design)
- **Stored:** 2026-12-05
- **Dependencies:** `cobe@0.6.4` — **not installed** (ask first) + `motion` (installed)
- **Status:** reference only — stored, not rebuilt in `src/` yet.

A WebGL globe drawn by cobe: a dotted sphere that turns on its own, can be dragged to spin,
and carries glowing markers at chosen coordinates. The canvas is painted by cobe's render loop and
the drag is fed back into its `phi` through a Motion spring.

## Props

| Prop        | Type          | Default | Description                                                                           |
| ----------- | ------------- | ------- | ------------------------------------------------------------------------------------- |
| `className` | `string`      | `-`     | The css classes for the component                                                     |
| `config`    | `COBEOptions` | `{}`    | The configuration options for the globe. More details [here](https://cobe.vercel.app) |

## Source code

```tsx
"use client"

import { useEffect, useRef } from "react"
import createGlobe, { type COBEOptions } from "cobe"
import { useMotionValue, useSpring } from "motion/react"

import { cn } from "@/lib/utils"

const MOVEMENT_DAMPING = 1400

const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 0,
  diffuse: 0.4,
  mapSamples: 16000,
  mapBrightness: 1.2,
  baseColor: [1, 1, 1],
  markerColor: [251 / 255, 100 / 255, 21 / 255],
  glowColor: [1, 1, 1],
  markers: [
    { location: [14.5995, 120.9842], size: 0.03 },
    { location: [19.076, 72.8777], size: 0.1 },
    { location: [23.8103, 90.4125], size: 0.05 },
    { location: [30.0444, 31.2357], size: 0.07 },
    { location: [39.9042, 116.4074], size: 0.08 },
    { location: [-23.5505, -46.6333], size: 0.1 },
    { location: [19.4326, -99.1332], size: 0.1 },
    { location: [40.7128, -74.006], size: 0.1 },
    { location: [34.6937, 135.5022], size: 0.05 },
    { location: [41.0082, 28.9784], size: 0.06 },
  ],
}

export function Globe({
  className,
  config = GLOBE_CONFIG,
}: {
  className?: string
  config?: COBEOptions
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const phiRef = useRef(0)
  const widthRef = useRef(0)
  const pointerInteracting = useRef<number | null>(null)
  const pointerInteractionMovement = useRef(0)

  const r = useMotionValue(0)
  const rs = useSpring(r, {
    mass: 1,
    damping: 30,
    stiffness: 100,
  })

  const updatePointerInteraction = (value: number | null) => {
    pointerInteracting.current = value
    if (canvasRef.current) {
      canvasRef.current.style.cursor = value !== null ? "grabbing" : "grab"
    }
  }

  const updateMovement = (clientX: number) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current
      pointerInteractionMovement.current = delta
      r.set(r.get() + delta / MOVEMENT_DAMPING)
    }
  }

  useEffect(() => {
    const onResize = () => {
      if (canvasRef.current) {
        widthRef.current = canvasRef.current.offsetWidth
      }
    }

    window.addEventListener("resize", onResize)
    onResize()

    const globe = createGlobe(canvasRef.current!, {
      ...config,
      width: widthRef.current * 2,
      height: widthRef.current * 2,
      onRender: (state) => {
        if (!pointerInteracting.current) phiRef.current += 0.005
        state.phi = phiRef.current + rs.get()
        state.width = widthRef.current * 2
        state.height = widthRef.current * 2
      },
    })

    setTimeout(() => (canvasRef.current!.style.opacity = "1"), 0)
    return () => {
      globe.destroy()
      window.removeEventListener("resize", onResize)
    }
  }, [rs, config])

  return (
    <div
      className={cn(
        "absolute inset-0 mx-auto aspect-square w-full max-w-150",
        className
      )}
    >
      <canvas
        className={cn(
          "size-full opacity-0 transition-opacity duration-500 contain-[layout_paint_size]"
        )}
        ref={canvasRef}
        onPointerDown={(e) => {
          pointerInteracting.current = e.clientX
          updatePointerInteraction(e.clientX)
        }}
        onPointerUp={() => updatePointerInteraction(null)}
        onPointerOut={() => updatePointerInteraction(null)}
        onMouseMove={(e) => updateMovement(e.clientX)}
        onTouchMove={(e) =>
          e.touches[0] && updateMovement(e.touches[0].clientX)
        }
      />
    </div>
  )
}

```

## Component CSS

No CSS file. All styling is Tailwind utility classes in the source. The demo's hard-coded
`zinc`/`neutral` palette, raw `rgb(...)` shadows and colour literals must be re-derived from the
theme tokens before this is rebuilt.

## Notes for this project

Dependencies: `cobe@0.6.4` is **not installed** and would need approval; `motion` is installed. If
the globe is only decoration, this is a large runtime cost for one visual.

Good fits: a contact or "where I am" hero, if the location is already public in `PROFILE.md`. Not a
"clients around the world" map.

Before it could ship here:

1. **Rank 3 — the canvas has no accessible name.** It is an empty `<canvas>`, so before JS it is
   blank and after JS it is non-text content. Add `role="img"` and an `aria-label`, plus one real
   line of text if the globe carries information. If it carries none, mark it decorative.
2. **Rank 3 — no reduced-motion path.** `phiRef.current += 0.005` turns the globe forever. Stop the
   auto-rotation under `prefers-reduced-motion`; a drag can still move it.
3. **Rank 3 — pointer-only interaction.** There is no keyboard way to spin the globe. That is
   acceptable for a decoration, not for anything the visitor must read from it.
4. **Rank 3 — `config` is an effect dependency.** Passing an inline `config={{ ... }}` recreates and
   destroys the cobe instance on every render. The default object is module-stable; document that a
   custom config must be memoised.
5. **Rank 3 — an un-cleaned `setTimeout` writes to the canvas.** `setTimeout(() => canvasRef.current.style.opacity = "1", 0)`
   can run after unmount and throw on `null`. Guard it or set the opacity through state.
6. **Rank 3 — drag listeners are on the canvas only.** `onMouseMove` and `onTouchMove` are React
   handlers on the element, so a drag that leaves the canvas stops tracking until the pointer
   returns. Use pointer capture if the drag should continue.
7. **Rank 2 — the markers are a claim.** The default pins are real cities with no relationship to
   this portfolio. Every marker must correspond to something true and published, or the globe must
   be labelled as an illustration.
8. **Rank 1 — location is personal data.** Never pin a home address, a neighbourhood or a precise
   city that `PROFILE.md` does not already publish. City-level only, and only if it is already
   public.
9. **Performance.** cobe renders continuously at 800×800 with `devicePixelRatio: 2` and 16,000
   samples. Lazy-load it, keep one per page, and consider pausing when off-screen.
