# SpringCheck

- **Category:** forms
- **Source:** React Bits — <https://reactbits.dev> (component: SpringCheck)
- **Collection:** React Bits (reactbits.dev)
- **Stored:** 2026-12-05
- **Dependencies:** `motion` (installed) + `@hugeicons/core-free-icons` — **not installed** (use `lucide-react`)
- **Status:** reference only — stored, not rebuilt in `src/` yet.

A checkbox that fills from its centre: the fill swells with a spring, the tick draws over it, and the
label fades while a rule wipes through it from the chosen side. Controlled or uncontrolled, and it
takes Space/Enter like a real control.

## Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| label | ReactNode | "Ship the build" | The words beside the box; the strike-through is exactly their width. |
| checked | boolean | undefined | Controlled state. A change from outside animates on the spring. |
| defaultChecked | boolean | false | Initial state when uncontrolled. |
| onChange | (checked: boolean) => void | - | Called on every toggle. |
| disabled | boolean | false | Dims the row and ignores input. |
| color | string | "#ffffff" | Ink: the label, the ring, the rule and the focus outline. |
| fillColor | string | "#ffffff" | The fill that swells out of the box centre. |
| checkColor | string | "#0b0b0f" | Stroke of the tick drawn over the fill. |
| boxSize | number | 28 | Box side in pixels; ring, gap and row height derive from it. |
| boxRadius | number | 9 | Box corner radius in pixels; half the size makes a circle. |
| fontSize | number | 18 | Label size in pixels; the rule thickness derives from it. |
| bounce | number | 0.2 | How far the fill swells past full. 0 arrives dead, 0.5 rebounds twice. |
| strikeLag | number | 0.12 | Where on the spring the rule starts: 0 wipes with the fill, 0.4 waits for the tick. |
| doneOpacity | number | 0.42 | How much ink the words keep once checked. |
| strike | "left" | "center" | "right" | "none" | "left" | Where the strike-through wipes from, or no rule at all. |
| ariaLabel | string | - | Accessible name when the label is not text. |
| className | string | "" | Extra classes for the row. |

## Source code

```jsx
'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, useMotionValue, useMotionValueEvent, useReducedMotion } from 'motion/react';
import { Tick02Icon } from '@hugeicons/core-free-icons';

import './SpringCheck.css';

const VISUAL_DURATION = 0.2;
const RULE_END = 0.84;
const SWELL = 0.35;
const TICK_PATH = String(Tick02Icon[0][1].d);
const ORIGIN = { left: 'left center', center: 'center', right: 'right center', none: 'left center' };

const clamp01 = value => Math.min(1, Math.max(0, value));
const zetaOf = bounce => (bounce <= 0 ? 1 : -Math.log(bounce) / Math.sqrt(Math.PI ** 2 + Math.log(bounce) ** 2));

const readings = (t, doneOpacity, strikeLag) => {
  const held = clamp01(t);
  return {
    fill: `scale(${Math.max(t, 0)})`,
    box: `scale(${1 + SWELL * Math.max(0, t - 1)})`,
    tick: 1 - held,
    word: 1 - (1 - doneOpacity) * held,
    rule: `scaleX(${clamp01((held - strikeLag) / (RULE_END - strikeLag))})`
  };
};

export default function SpringCheck({
  label = 'Ship the build',
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  color = '#ffffff',
  fillColor = '#ffffff',
  checkColor = '#0b0b0f',
  boxSize = 28,
  boxRadius = 9,
  fontSize = 18,
  bounce = 0.2,
  strikeLag = 0.12,
  doneOpacity = 0.42,
  strike = 'left',
  ariaLabel,
  className = ''
}) {
  const controlled = checked !== undefined;
  const [inner, setInner] = useState(defaultChecked);
  const on = controlled ? checked : inner;
  const reduce = useReducedMotion();

  const t = useMotionValue(on ? 1 : 0);
  const viaPointer = useRef(false);
  const instant = useRef(false);
  const rowRef = useRef(null);
  const boxRef = useRef(null);
  const fillRef = useRef(null);
  const tickRef = useRef(null);
  const wordRef = useRef(null);
  const ruleRef = useRef(null);
  const cfg = useRef({ doneOpacity, strikeLag });
  cfg.current = { doneOpacity, strikeLag };

  const write = value => {
    const r = readings(value, cfg.current.doneOpacity, cfg.current.strikeLag);
    if (fillRef.current) fillRef.current.style.transform = r.fill;
    if (boxRef.current) boxRef.current.style.transform = r.box;
    if (tickRef.current) tickRef.current.style.strokeDashoffset = r.tick;
    if (wordRef.current) wordRef.current.style.opacity = r.word;
    if (ruleRef.current) ruleRef.current.style.transform = r.rule;
  };
  useMotionValueEvent(t, 'change', write);
  useLayoutEffect(() => {
    write(t.get());
  });

  useEffect(() => {
    const target = on ? 1 : 0;
    if (reduce || instant.current) {
      instant.current = false;
      t.jump(target);
      return undefined;
    }
    if (t.get() === target && t.getVelocity() === 0) return undefined;
    const controls = animate(t, target, {
      type: 'spring',
      visualDuration: VISUAL_DURATION,
      bounce: 1 - zetaOf(bounce)
    });
    return () => controls.stop();
  }, [on, reduce, bounce, t]);

  const handlePointerDown = e => {
    if (e.button !== 0 || disabled) return;
    viaPointer.current = true;
    if (!reduce && rowRef.current) rowRef.current.dataset.pressed = '';
  };
  const handlePointerUp = () => {
    if (rowRef.current) delete rowRef.current.dataset.pressed;
  };
  const handlePointerCancel = () => {
    viaPointer.current = false;
    handlePointerUp();
  };
  const toggle = () => {
    if (disabled) return;
    instant.current = !viaPointer.current;
    viaPointer.current = false;
    const next = !on;
    if (!controlled) setInner(next);
    onChange?.(next);
  };

  const r = readings(t.get(), doneOpacity, strikeLag);
  const ring = boxSize >= 24 ? 2 : 1.5;
  const gap = Math.min(16, Math.max(8, Math.round(boxSize * 0.43)));
  const ruleHeight = Math.max(1.5, Math.round(fontSize / 6) / 2);

  return (
    <button
      ref={rowRef}
      type="button"
      role="checkbox"
      aria-checked={on}
      aria-label={ariaLabel}
      disabled={disabled}
      className={`spring-check${className ? ` ${className}` : ''}`}
      style={{
        '--sc-ink': color,
        '--sc-fill': fillColor,
        '--sc-check': checkColor,
        '--sc-box': `${boxSize}px`,
        '--sc-radius': `${boxRadius}px`,
        '--sc-font': `${fontSize}px`,
        '--sc-ring': `${ring}px`,
        '--sc-gap': `${gap}px`,
        '--sc-row': `${Math.max(44, boxSize + 16)}px`,
        '--sc-rule': `${ruleHeight}px`,
        '--sc-origin': ORIGIN[strike] || ORIGIN.left
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onPointerLeave={handlePointerCancel}
      onClick={toggle}
    >
      <span className="spring-check__press">
        <span ref={boxRef} className="spring-check__box" style={{ transform: r.box }}>
          <span className="spring-check__ring" aria-hidden="true" />
          <span ref={fillRef} className="spring-check__fill" style={{ transform: r.fill }} />
          <svg className="spring-check__tick" viewBox="0 0 24 24" aria-hidden="true">
            <path ref={tickRef} d={TICK_PATH} pathLength={1} strokeDasharray={1} style={{ strokeDashoffset: r.tick }} />
          </svg>
        </span>
      </span>
      <span className="spring-check__label">
        <span ref={wordRef} className="spring-check__word" style={{ opacity: r.word }}>
          {label}
        </span>
        {strike !== 'none' ? (
          <span ref={ruleRef} className="spring-check__rule" aria-hidden="true" style={{ transform: r.rule }} />
        ) : null}
      </span>
    </button>
  );
}

```

## Component CSS

```css
.spring-check {
  --sc-ink: #ffffff;
  --sc-fill: #ffffff;
  --sc-check: #0b0b0f;
  --sc-box: 28px;
  --sc-radius: 9px;
  --sc-font: 18px;
  --sc-ring: 2px;
  --sc-gap: 12px;
  --sc-row: 44px;
  --sc-rule: 1.5px;
  --sc-origin: left center;
  --sc-ease-out: cubic-bezier(0.23, 1, 0.32, 1);

  display: inline-flex;
  align-items: center;
  gap: var(--sc-gap);
  min-height: var(--sc-row);
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: var(--sc-ink);
  font-family: inherit;
  font-size: var(--sc-font);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.01em;
  text-align: left;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  outline: none;
}

.spring-check:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.spring-check__press {
  flex: none;
  width: var(--sc-box);
  height: var(--sc-box);
  border-radius: var(--sc-radius);
  transition: transform 160ms var(--sc-ease-out);
}

.spring-check[data-pressed] .spring-check__press {
  transform: scale(0.95);
}

.spring-check:focus-visible .spring-check__press {
  outline: 2px solid color-mix(in srgb, var(--sc-ink) 45%, transparent);
  outline-offset: 3px;
}

.spring-check__box {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  overflow: hidden;
  transform-origin: center;
}

.spring-check__ring {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 var(--sc-ring) var(--sc-ink);
  opacity: 0.28;
  transition: opacity 120ms ease;
}

@media (hover: hover) and (pointer: fine) {
  .spring-check:not(:disabled):hover .spring-check__ring {
    opacity: 0.5;
  }
}

.spring-check__fill {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--sc-fill);
  transform-origin: center;
}

.spring-check__tick {
  position: relative;
  width: 68%;
  height: 68%;
  overflow: visible;
  fill: none;
  stroke: var(--sc-check);
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.spring-check__label {
  position: relative;
  display: inline-block;
}

.spring-check__word {
  display: inline-block;
}

.spring-check__rule {
  position: absolute;
  left: 0;
  right: 0;
  top: 46%;
  height: var(--sc-rule);
  border-radius: 2px;
  background: currentColor;
  transform-origin: var(--sc-origin);
  pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  .spring-check__press {
    transition: none;
  }
}

```

## Notes for this project

Dependencies: `motion` is installed; the tick path is read out of `@hugeicons/core-free-icons`
(`Tick02Icon[0][1].d`), which is **not installed** and whose data shape is not guaranteed. Replace it
with a local path constant or `lucide-react`'s `Check`.

Good fits: the `/contact` consent checkbox ("I agree to be contacted about this enquiry"), or a task
list in `/admin`.

Before it could ship here:

1. **Rank 3 — the done label is 42% opacity.** `doneOpacity` defaults to 0.42 and the label is still
   meaningful content after checking. That is far below 4.5:1 in both themes. Use a muted token that
   passes, or rely on the strike and the filled box and keep the ink.
2. **Rank 3 — a `<button role="checkbox">` instead of a real checkbox.** The pattern works (Space and
   Enter both fire the native click) and `aria-checked` is set, but a native
   `<input type="checkbox">` gives you form participation, `:checked`, `required`, validation and
   screen-reader familiarity for free. In a real form, prefer the input with a styled indicator.
3. **Rank 3 — no `aria-describedby` for the consent text.** For a consent checkbox, the label *is* the
   legal text and should be the accessible name, not an `aria-label` override. Pass the long text as
   children, not as `ariaLabel`.
4. **Rank 3 — the strike position is `top: 46%`.** It is a fixed offset scaled by `fontSize`, so it
   sits across ascenders/descenders at some sizes and misses at others. Measure the text's middle, or
   use `text-decoration: line-through` under reduce.
5. **Rank 3 — reduced motion is live.** `useReducedMotion` jumps the value and skips the spring; the
   CSS removes the press scale. The fill, tick and rule all resolve instantly. Good.
6. **Rank 3 — the focus ring is on the box, not the row.** `.spring-check:focus-visible
   .spring-check__press` draws an outline around the 28px box only. That is visible and acceptable;
   for a full-row target, ring the row instead so the target is obvious.
7. **Rank 3 — `ariaLabel` is optional.** With a text label and no `ariaLabel`, the name comes from the
   button's content — which includes the strike span and the tick svg, both `aria-hidden`. Fine. With
   a ReactNode label, pass `ariaLabel`.
8. **Rank 3 — `useLayoutEffect` with no dependency array** writes styles on every render. Harmless at
   this size, but it defeats the point of the Motion value; drop it and rely on the change listener.
9. **Rank 2 — the default label "Ship the build" is demo copy.** If a checkbox is used, its text must
   be a real consent or a real task from `PROFILE.md`, and a checked state must not claim something
   happened that did not.
10. **Rank 1 — consent is personal data handling.** The checked state must never be pre-checked, must
    map to a real recorded consent, and must not be bundled with marketing opt-in by default.
11. **Layout.** `boxSize` 28 with `min-height: 44px` on the row meets the touch target; `boxRadius` at
    half the size makes a circle. At 375px a long consent label wraps and the strike span stretches to
    the full inline width — test a three-line label, because the rule is absolutely positioned over a
    multi-line `<span>` and will only strike the last line box in some browsers.
