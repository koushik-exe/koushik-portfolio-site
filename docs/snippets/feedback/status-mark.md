# StatusMark

- **Category:** feedback
- **Source:** React Bits — <https://reactbits.dev> (component: StatusMark)
- **Collection:** React Bits (reactbits.dev)
- **Stored:** 2026-12-05
- **Dependencies:** `motion` (installed)
- **Status:** reference only — stored, not rebuilt in `src/` yet.

A lifecycle glyph in a 24-unit ring: dashed while pending, a spinning or determinate arc while
running, then a check or a cross, with an optional label that dims and gets struck through. Every
state change morphs the same ring in place with Motion, and the label is announced through a
visually hidden status line when a label is present.

## Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| status | "pending" | "running" | "done" | "failed" | "cancelled" | "pending" | The lifecycle state. Every change morphs the glyph in place. |
| progress | number | undefined | 0 to 1 while running. Leave it out for an indeterminate spinning arc. |
| label | ReactNode | undefined | Text beside the glyph. It dims and gets struck. |
| color | string | "currentColor" | Ring, arc, cancelled cross and label. |
| doneColor | string | "#22c55e" | Ring, wash and check when done. |
| errorColor | string | "#ef4444" | Ring, wash and cross when failed. |
| size | number | 20 | Glyph size in pixels. The label gap is half of it. |
| strokeWidth | number | 2 | Stroke width in the 24-unit box. The ring shrinks to keep its margin. |
| dashes | number | 8 | Dashes in the idle ring, the ones that fuse into the arc. |
| fontSize | number | 14 | Label size in pixels. The strike scales with it. |
| spinDuration | number | 1100 | Milliseconds per turn of the indeterminate arc. |
| arcLength | number | 0.68 | Share of the ring the indeterminate arc covers. |
| drawDuration | number | 240 | Milliseconds the check or cross takes to draw. |
| fillOpacity | number | 0.06 | The wash inside a finished ring. |
| strike | boolean | true | Strikes the label through when done. |
| strikeDelay | number | 60 | Milliseconds after the check starts before the strike wipes in. |
| className | string | "" | Extra classes for the root. |
| style | CSSProperties | undefined | Inline styles merged onto the root. |

## Source code

```jsx
'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { animate, useMotionValue, useReducedMotion } from 'motion/react';

import './StatusMark.css';

const UI = { type: 'spring', duration: 0.3, bounce: 0 };
const MORPH = { duration: 0.3, ease: [0.77, 0, 0.175, 1] };
const CHECK = 'M7.5 12.25 10.5 15.25 16.75 8.75';
const CROSS = 'M8.5 8.5 15.5 15.5M15.5 8.5 8.5 15.5';
const TEXT = {
  pending: 'Pending',
  running: 'In progress',
  done: 'Completed',
  failed: 'Failed',
  cancelled: 'Cancelled'
};
const IDLE_DASH = 0.3;

const clamp01 = v => Math.min(1, Math.max(0, v));

export default function StatusMark({
  status = 'pending',
  progress,
  label,
  color = 'currentColor',
  doneColor = '#22c55e',
  errorColor = '#ef4444',
  size = 20,
  strokeWidth = 2,
  dashes = 8,
  fontSize = 14,
  spinDuration = 1100,
  arcLength = 0.68,
  drawDuration = 240,
  fillOpacity = 0.06,
  strike = true,
  strikeDelay = 60,
  className = '',
  style
}) {
  const reduce = useReducedMotion();
  const r = 10 - strokeWidth / 2;
  const C = 2 * Math.PI * r;
  const P = C / Math.max(1, dashes);
  const determinate = status === 'running' && Number.isFinite(progress);
  const indeterminate = status === 'running' && !determinate;
  const solid = status === 'running' || status === 'done' || status === 'failed';
  const targetArc = indeterminate ? arcLength : determinate ? clamp01(progress) : 1;

  const mode = useMotionValue(solid ? 1 : 0);
  const arc = useMotionValue(targetArc);
  const travel = useMotionValue(0);
  const ringRef = useRef(null);
  const geo = useRef({ C, P });
  geo.current = { C, P };
  const gen = useRef(0);

  const writeDash = () => {
    const g = geo.current;
    const m = mode.get();
    const a = arc.get();
    const dash = IDLE_DASH * g.P + (a * g.C - IDLE_DASH * g.P) * m;
    const gap = (1 - IDLE_DASH) * g.P + ((1 - a) * g.C - (1 - IDLE_DASH) * g.P) * m;
    ringRef.current?.setAttribute('stroke-dasharray', `${Math.max(0, dash)} ${Math.max(0, gap)}`);
  };
  useLayoutEffect(() => {
    writeDash();
    ringRef.current?.setAttribute('stroke-dashoffset', String(travel.get()));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [C, P]);
  useEffect(() => {
    const offs = [
      mode.on('change', writeDash),
      arc.on('change', writeDash),
      travel.on('change', v => ringRef.current?.setAttribute('stroke-dashoffset', String(v)))
    ];
    return () => {
      offs.forEach(off => off());
      mode.stop();
      arc.stop();
      travel.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const g = ++gen.current;
    if (reduce) {
      mode.jump(solid ? 1 : 0);
      arc.jump(targetArc);
      travel.jump(0);
      return;
    }
    if (mode.get() === 0) arc.jump(targetArc);
    animate(mode, solid ? 1 : 0, MORPH);
    animate(arc, targetArc, UI);
    if (indeterminate) {
      const t0 = travel.get();
      animate(travel, [t0, t0 - C], { duration: spinDuration / 1000, ease: 'linear', repeat: Infinity });
      return;
    }
    const unit = determinate ? C : P;
    const to = Math.floor(travel.get() / unit) * unit;
    animate(travel, to, UI).then(() => {
      if (gen.current === g) travel.jump(0);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, determinate, targetArc, reduce, C, P, spinDuration]);

  const spoken = TEXT[status] + (determinate ? `, ${Math.round(clamp01(progress) * 100)}%` : '');
  const hasLabel = label !== undefined && label !== null;

  return (
    <span
      className={`status-mark${className ? ` ${className}` : ''}`}
      data-status={status}
      data-indeterminate={indeterminate ? '' : undefined}
      data-strike={strike ? '' : undefined}
      style={{
        '--sm-size': `${size}px`,
        '--sm-stroke': strokeWidth,
        '--sm-color': color,
        '--sm-done': doneColor,
        '--sm-error': errorColor,
        '--sm-fill': fillOpacity,
        '--sm-font': `${fontSize}px`,
        '--sm-draw': `${drawDuration}ms`,
        '--sm-strike-delay': `${120 + strikeDelay}ms`,
        ...style
      }}
    >
      <svg
        className="status-mark__glyph"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        role={hasLabel ? undefined : 'img'}
        aria-label={hasLabel ? undefined : spoken}
        aria-hidden={hasLabel || undefined}
      >
        <circle className="status-mark__track" cx="12" cy="12" r={r} transform="rotate(-90 12 12)" />
        <circle ref={ringRef} className="status-mark__ring" cx="12" cy="12" r={r} transform="rotate(-90 12 12)" />
        <path className="status-mark__check" d={CHECK} pathLength="1" />
        <path className="status-mark__cross" d={CROSS} pathLength="1" />
      </svg>
      {hasLabel ? <span className="status-mark__sr">{spoken}: </span> : null}
      {hasLabel ? (
        <span className="status-mark__label">
          {label}
          <span className="status-mark__strike" aria-hidden="true" />
        </span>
      ) : null}
    </span>
  );
}

```

## Component CSS

```css
.status-mark {
  --sm-size: 20px;
  --sm-stroke: 2;
  --sm-color: currentColor;
  --sm-done: #22c55e;
  --sm-error: #ef4444;
  --sm-fill: 0.06;
  --sm-font: 14px;
  --sm-draw: 240ms;
  --sm-strike-delay: 180ms;
  --sm-muted: 0.55;
  --sm-check-delay: 120ms;
  --sm-label-o: 0.65;
  --sm-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --sm-ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);

  position: relative;
  display: inline-flex;
  align-items: center;
  gap: calc(var(--sm-size) * 0.5);
  vertical-align: middle;
  line-height: 1;
}

.status-mark__glyph {
  flex: none;
  overflow: visible;
  color: var(--sm-color);
  transition: color 200ms ease;
}

.status-mark[data-status='done'] .status-mark__glyph {
  color: var(--sm-done);
}

.status-mark[data-status='failed'] .status-mark__glyph {
  color: var(--sm-error);
}

.status-mark__track {
  fill: currentColor;
  stroke: currentColor;
  stroke-width: var(--sm-stroke);
  fill-opacity: 0;
  stroke-opacity: 0;
  transition:
    fill-opacity 180ms ease,
    stroke-opacity 200ms ease;
}

.status-mark[data-status='running'] .status-mark__track {
  stroke-opacity: 0.2;
}

.status-mark[data-status='done'] .status-mark__track,
.status-mark[data-status='failed'] .status-mark__track {
  fill-opacity: var(--sm-fill);
}

.status-mark__ring {
  fill: none;
  stroke: currentColor;
  stroke-width: var(--sm-stroke);
  stroke-linecap: round;
  opacity: var(--sm-muted);
  transition: opacity 200ms ease;
}

.status-mark[data-status='running'] .status-mark__ring,
.status-mark[data-status='done'] .status-mark__ring,
.status-mark[data-status='failed'] .status-mark__ring {
  opacity: 1;
}

.status-mark__check,
.status-mark__cross {
  fill: none;
  stroke: currentColor;
  stroke-width: var(--sm-stroke);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1 2;
  stroke-dashoffset: 1.05;
  opacity: 0;
  transition:
    stroke-dashoffset 160ms var(--sm-ease-out),
    opacity 0ms linear 160ms;
}

.status-mark[data-status='done'] .status-mark__check,
.status-mark[data-status='failed'] .status-mark__cross,
.status-mark[data-status='cancelled'] .status-mark__cross {
  stroke-dashoffset: 0;
  opacity: 1;
  transition:
    stroke-dashoffset var(--sm-draw) var(--sm-ease-out) var(--sm-check-delay),
    opacity 0ms linear var(--sm-check-delay);
}

.status-mark__label {
  position: relative;
  color: var(--sm-color);
  font-size: var(--sm-font);
  line-height: 1.25;
  opacity: var(--sm-label-o);
  transition: opacity 200ms ease;
}

.status-mark[data-status='running'] {
  --sm-label-o: 1;
}

.status-mark[data-status='done'] {
  --sm-label-o: 0.6;
}

.status-mark[data-status='failed'] {
  --sm-label-o: 1;
}

.status-mark[data-status='cancelled'] {
  --sm-label-o: 0.55;
}

.status-mark__strike {
  position: absolute;
  top: 50%;
  right: 0;
  left: 0;
  height: max(1px, calc(var(--sm-font) / 14));
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left center;
  translate: 0 -50%;
  pointer-events: none;
  transition: transform 160ms var(--sm-ease-out);
}

.status-mark[data-status='done'][data-strike] .status-mark__strike {
  transform: scaleX(1);
  transition: transform 280ms var(--sm-ease-out) var(--sm-strike-delay);
}

.status-mark__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@keyframes sm-breathe {
  50% {
    opacity: 0.45;
  }
}

@media (prefers-reduced-motion: reduce) {
  .status-mark[data-indeterminate] .status-mark__ring {
    animation: sm-breathe 1400ms var(--sm-ease-in-out) infinite;
  }

  .status-mark__check,
  .status-mark__cross {
    stroke-dashoffset: 0;
    transition: opacity 200ms ease;
  }

  .status-mark__strike {
    opacity: 0;
    transform: scaleX(1) !important;
    transition: opacity 200ms ease;
  }

  .status-mark[data-status='done'][data-strike] .status-mark__strike {
    opacity: 1;
  }
}

```

## Notes for this project

Dependencies: `motion` is installed; no icon package is used (the check and cross are inline paths).

Good fits: a task or pipeline list in `/admin`, or a "current focus" list on `/about` where each row
has a real lifecycle. Not for a marketing feature grid.

Before it could ship here:

1. **Rank 3 — the reduced-motion block adds an infinite loop.** Under
   `prefers-reduced-motion: reduce`, `.status-mark[data-indeterminate] .status-mark__ring` runs
   `sm-breathe` (opacity 1 → 0.45) forever. That is the one thing the project's motion policy forbids
   in the reduce path: it must render a final state. Remove the animation and let the indeterminate
   arc sit still (the dashed arc already reads as "waiting"). This is the single biggest fix here.
2. **Rank 3 — status changes are not announced.** With a label, the visible glyph is `aria-hidden` and
   a visually hidden line holds "Completed: …", but nothing is a live region. A row that flips from
   running to done will not be announced. Wrap a list in `aria-live="polite"` or give the row
   `role="status"` when it settles.
3. **Rank 3 — the done label drops to 60% opacity and the cancelled one to 55%.** At 14px that is a
   contrast failure for text that still carries meaning (which task finished). Keep the ink at 100%
   and signal the state with the glyph and the strike, not with transparency.
4. **Rank 3 — the strike is the only "done" cue on the label.** `strike` is on by default; a
   line-through over a dim label is easily read as "deleted". Since the ring also shows a tick, the
   strike is redundant here — consider `strike={false}`.
5. **Rank 3 — colour tokens.** `doneColor` and `errorColor` are raw hex; the project already has
   `--success` and `--destructive`. `color` defaults to `currentColor`, which is right. Verify the
   pink/green against the paper background in both themes at the 2px stroke weight (3:1 minimum for
   graphics).
6. **Rank 3 — reduced motion is live and otherwise correct.** `useReducedMotion` is from Motion, so a
   mid-session change applies; the dash morph jumps, the spin stops and the check is drawn instantly.
   Keep that, minus the breathe loop above.
7. **Rank 3 — the glyph semantics are right.** Without a label the svg is `role="img"` with a spoken
   name; with a label the svg is hidden and the label carries a screen-reader prefix. Keep it, and
   keep the `aria-label` text free of the visual state words that duplicate it.
8. **Rank 2 — `TEXT` maps status to words** ("Pending", "In progress", "Completed", "Failed",
   "Cancelled"). These are true descriptions of the status prop, not invented metrics, so they are
   safe — but the surrounding row still needs real copy from `PROFILE.md`.
9. **Performance.** Three Motion values and a `stroke-dasharray` write per change; the indeterminate
   spin is a Motion loop that is stopped on unmount. Cheap. Keep `dashes` at 8; a large value creates
   tiny dashes that alias at 16px.
10. **Layout.** `size` is fixed pixels and the label gap is half of it, so a 20px mark beside 14px
    text is balanced. `strokeWidth` shrinks the ring radius to keep a margin; values above 4 will
    crowd the 24-unit box.
