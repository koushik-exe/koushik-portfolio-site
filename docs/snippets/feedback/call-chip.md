# CallChip

- **Category:** feedback
- **Source:** React Bits — <https://reactbits.dev> (component: CallChip)
- **Collection:** React Bits (reactbits.dev)
- **Stored:** 2026-12-05
- **Dependencies:** `@hugeicons/react`, `@hugeicons/core-free-icons` — **not installed** (replace with `lucide-react`)
- **Status:** reference only — stored, not rebuilt in `src/` yet.

A compact status chip for a tool call: a glyph, the tool name, its argument and a millisecond
counter. While running, a fill wipes across to a 90% park over `expectedMs`; done completes the fill
with a green wash and swaps the glyph to a tick; error stops the fill, tints it red, shakes once and
turns the whole chip into a retry button.

## Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| icon | "terminal" | "file" | "search" | "edit" | ReactNode | "terminal" | The tool glyph. It rolls out when the call resolves. |
| name | string | "bash" | The tool name. |
| argument | string | "npm test" | The argument. |
| status | "idle" | "running" | "done" | "error" | "running" | Running wipes the fill across and ticks the counter. Done completes it with a wash. Error stops it, tints and shakes. |
| expectedMs | number | 2500 | Milliseconds the fill takes to reach its 90% park, the time you expect the call to take. |
| size | number | 34 | Chip height in pixels. Font, padding and glyph follow. |
| radius | number | 10 | Corner radius in pixels. Half the height is a pill. |
| color | string | "currentColor" | Ink for the text and the tool glyph. |
| surfaceColor | string | "#27272a" | The chip surface. |
| progressColor | string | "currentColor" | The fill that wipes across while running. |
| progressOpacity | number | 0.08 | How strong that fill is. |
| doneColor | string | "#22c55e" | The success wash and the check. |
| errorColor | string | "#ef4444" | The stopped fill and the retry glyph on error. |
| washOpacity | number | 0.14 | Strength of the success wash and of the error tint. |
| shake | number | 6 | Error shake amplitude in pixels. 0 tints only. |
| showTimer | boolean | true | Shows the millisecond counter. |
| onRetry | () => void | - | When set, the failed chip becomes a retry button. |
| className | string | "" | Extra classes for the root. |
| style | CSSProperties | undefined | Inline styles merged onto the root. |

## Source code

```jsx
'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  CommandLineIcon,
  File02Icon,
  PencilEdit01Icon,
  RefreshIcon,
  Search01Icon,
  Tick02Icon
} from '@hugeicons/core-free-icons';

import './CallChip.css';

const HOLD_AT = 0.9;
const SHAKE = [0, -1, 1, -0.66, 0.66, -0.33, 0];
const ICONS = { terminal: CommandLineIcon, file: File02Icon, search: Search01Icon, edit: PencilEdit01Icon };
const WORDS = { running: 'running', done: 'done', error: 'failed', idle: 'queued' };

const fmt = ms => (ms < 10000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(1)} s`);
const reduceMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
const glyphOf = s => (s === 'done' ? 'check' : s === 'error' ? 'retry' : 'tool');

export default function CallChip({
  icon = 'terminal',
  name = 'bash',
  argument = 'npm test',
  status = 'running',
  expectedMs = 2500,
  size = 34,
  radius = 10,
  color = 'currentColor',
  surfaceColor = '#27272a',
  progressColor = 'currentColor',
  progressOpacity = 0.08,
  doneColor = '#22c55e',
  errorColor = '#ef4444',
  washOpacity = 0.14,
  shake = 6,
  showTimer = true,
  onRetry,
  className = '',
  style
}) {
  const rootRef = useRef(null);
  const fillRef = useRef(null);
  const timerRef = useRef(null);
  const mountedRef = useRef(false);
  const fraction = useRef(0);
  const clock = useRef({ ms: 0 });
  const shakeAnim = useRef(null);
  const statusRef = useRef(status);
  statusRef.current = status;
  const [mounted, setMounted] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [announce, setAnnounce] = useState('');
  const roll = useRef({ cur: glyphOf(status), prev: null });
  if (glyphOf(status) !== roll.current.cur) roll.current = { cur: glyphOf(status), prev: roll.current.cur };

  const setFraction = (f, instant) => {
    const fill = fillRef.current;
    if (!fill) return;
    fraction.current = f;
    if (instant) fill.style.transition = 'none';
    fill.style.transform = `scaleX(${f})`;
    if (instant) {
      void fill.getBoundingClientRect();
      fill.style.transition = '';
    }
  };
  const apply = (s, animate) => {
    if (s === 'running') {
      shakeAnim.current?.cancel();
      setFraction(0, true);
      if (animate) setFraction(HOLD_AT, false);
    } else if (s === 'done') {
      setFraction(1, !animate);
    } else if (s === 'error') {
      const fill = fillRef.current;
      const live = fill ? new DOMMatrix(getComputedStyle(fill).transform).a : fraction.current;
      setFraction(Math.min(1, Math.max(0, live)), true);
      if (animate && shake > 0 && !reduceMotion() && rootRef.current) {
        shakeAnim.current = rootRef.current.animate(
          SHAKE.map(k => ({ transform: `translateX(${k * shake}px)`, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' })),
          { duration: 450, composite: 'add' }
        );
      }
    } else setFraction(0, true);
  };

  useEffect(() => {
    mountedRef.current = true;
    setMounted(true);
    apply(statusRef.current, statusRef.current === 'running');
    return () => {
      mountedRef.current = false;
      shakeAnim.current?.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useLayoutEffect(() => {
    if (mountedRef.current) apply(status, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  useEffect(() => {
    const write = ms => {
      clock.current.ms = ms;
      if (timerRef.current) timerRef.current.textContent = fmt(ms);
    };
    if (status !== 'running') {
      if ((status === 'idle' || !clock.current.ms) && timerRef.current) timerRef.current.textContent = '—';
      return undefined;
    }
    const startedAt = performance.now();
    write(0);
    if (reduceMotion()) {
      const id = setInterval(() => write(performance.now() - startedAt), 100);
      return () => {
        clearInterval(id);
        write(performance.now() - startedAt);
      };
    }
    let raf = 0;
    const tick = () => {
      write(performance.now() - startedAt);
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      write(performance.now() - startedAt);
    };
  }, [status]);
  useEffect(() => {
    const ms = showTimer && clock.current.ms ? Math.round(clock.current.ms) : 0;
    const when = status === 'done' && ms ? ` in ${ms} ms` : status === 'error' && ms ? ` after ${ms} ms` : '';
    setAnnounce(`${name} ${argument}, ${WORDS[status] ?? status}${when}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  const font = Math.max(11, Math.round(size * 0.38));
  const glyphState = g => (g === roll.current.cur ? 'in' : g === roll.current.prev ? 'out' : undefined);
  const toolIcon = typeof icon === 'string' ? (ICONS[icon] ?? ICONS.terminal) : null;
  const iconSize = font + 2;

  return (
    <span
      ref={rootRef}
      role="status"
      aria-busy={status === 'running' || undefined}
      data-status={status}
      data-mounted={mounted ? '' : undefined}
      data-pressed={pressed ? '' : undefined}
      className={`call-chip${className ? ` ${className}` : ''}`}
      style={{
        '--cc-size': `${size}px`,
        '--cc-font': `${font}px`,
        '--cc-pad': `${Math.round(size * 0.35)}px`,
        '--cc-gap': `${Math.round(font * 0.55)}px`,
        '--cc-radius': `${radius}px`,
        '--cc-color': color,
        '--cc-surface': surfaceColor,
        '--cc-progress': progressColor,
        '--cc-progress-pct': `${progressOpacity * 100}%`,
        '--cc-done': doneColor,
        '--cc-error': errorColor,
        '--cc-wash-pct': `${washOpacity * 100}%`,
        '--cc-expected': `${expectedMs}ms`,
        ...style
      }}
    >
      <span ref={fillRef} className="call-chip__fill" aria-hidden="true" />
      <span className="call-chip__slot" aria-hidden="true">
        <span className="call-chip__glyph" data-state={glyphState('tool')}>
          {toolIcon ? <HugeiconsIcon icon={toolIcon} size={iconSize} strokeWidth={1.8} /> : icon}
        </span>
        <span className="call-chip__glyph" data-state={glyphState('check')}>
          <HugeiconsIcon icon={Tick02Icon} size={iconSize} strokeWidth={2.2} />
        </span>
        <span className="call-chip__glyph" data-state={glyphState('retry')}>
          <HugeiconsIcon icon={RefreshIcon} size={iconSize} strokeWidth={2} />
        </span>
      </span>
      <span className="call-chip__name" aria-hidden="true">
        {name}
      </span>
      <span className="call-chip__arg" aria-hidden="true">
        {argument}
      </span>
      {showTimer ? (
        <span ref={timerRef} className="call-chip__timer" aria-hidden="true">
          0 ms
        </span>
      ) : null}
      {status === 'error' && onRetry ? (
        <button
          type="button"
          className="call-chip__retry"
          aria-label={`Retry ${name} ${argument}`}
          onClick={() => onRetry()}
          onPointerDown={() => setPressed(true)}
          onPointerUp={() => setPressed(false)}
          onPointerCancel={() => setPressed(false)}
        />
      ) : null}
      <span className="call-chip__sr">{announce}</span>
    </span>
  );
}

```

## Component CSS

```css
.call-chip {
  --cc-size: 34px;
  --cc-font: 13px;
  --cc-pad: 12px;
  --cc-gap: 7px;
  --cc-radius: 10px;
  --cc-color: currentColor;
  --cc-surface: #27272a;
  --cc-progress: currentColor;
  --cc-progress-pct: 8%;
  --cc-done: #22c55e;
  --cc-error: #ef4444;
  --cc-wash-pct: 14%;
  --cc-expected: 2500ms;
  --cc-ease-out: cubic-bezier(0.23, 1, 0.32, 1);

  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--cc-gap);
  box-sizing: border-box;
  height: var(--cc-size);
  padding: 0 var(--cc-pad);
  border-radius: var(--cc-radius);
  overflow: hidden;
  background: var(--cc-surface);
  color: var(--cc-color);
  font-size: var(--cc-font);
  line-height: 1;
  white-space: nowrap;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  transition: transform 160ms var(--cc-ease-out);
}

.call-chip[data-status='error'] {
  cursor: pointer;
}

.call-chip[data-pressed] {
  transform: scale(0.97);
}

.call-chip__fill {
  position: absolute;
  inset: 0;
  background: color-mix(in srgb, var(--cc-progress) var(--cc-progress-pct), transparent);
  transform: scaleX(0);
  transform-origin: left center;
  clip-path: inset(0 0 0 0);
  pointer-events: none;
}

.call-chip[data-status='running'] .call-chip__fill {
  transition: transform var(--cc-expected) linear;
}

.call-chip[data-status='done'] .call-chip__fill {
  background: color-mix(in srgb, var(--cc-done) var(--cc-wash-pct), transparent);
  clip-path: inset(100% 0 0 0);
  transition:
    transform 200ms var(--cc-ease-out),
    background-color 120ms ease,
    clip-path 400ms var(--cc-ease-out) 200ms;
}

.call-chip[data-status='error'] .call-chip__fill {
  background: color-mix(in srgb, var(--cc-error) var(--cc-wash-pct), transparent);
  transition: background-color 200ms ease;
}

.call-chip:not([data-mounted]) .call-chip__fill,
.call-chip:not([data-mounted]) .call-chip__glyph {
  transition: none !important;
}

.call-chip__slot {
  position: relative;
  flex: none;
  width: calc(var(--cc-font) + 2px);
  height: calc(var(--cc-font) + 2px);
  overflow: hidden;
}

.call-chip__glyph {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  opacity: 0;
  transform: translateY(70%);
  filter: blur(3px);
}

.call-chip__glyph[data-state='in'] {
  opacity: 1;
  transform: none;
  filter: blur(0);
  transition:
    opacity 240ms var(--cc-ease-out),
    transform 240ms var(--cc-ease-out),
    filter 240ms var(--cc-ease-out);
}

.call-chip__glyph[data-state='out'] {
  transform: translateY(-70%);
  transition:
    opacity 160ms var(--cc-ease-out),
    transform 160ms var(--cc-ease-out),
    filter 160ms var(--cc-ease-out);
}

.call-chip[data-status='done'] .call-chip__glyph[data-state='in'] {
  color: var(--cc-done);
}

.call-chip[data-status='error'] .call-chip__glyph[data-state='in'] {
  color: var(--cc-error);
}

.call-chip__name,
.call-chip__arg,
.call-chip__timer {
  position: relative;
}

.call-chip__name {
  font-weight: 500;
}

.call-chip__arg {
  opacity: 0.72;
}

.call-chip__timer {
  min-width: 6ch;
  font-variant-numeric: tabular-nums;
  text-align: right;
  opacity: 0.5;
}

.call-chip__retry {
  position: absolute;
  inset: -5px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--cc-radius);
  background: transparent;
  appearance: none;
  cursor: pointer;
  outline: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

.call-chip__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .call-chip[data-status='done'] .call-chip__fill {
    clip-path: inset(0 0 0 0);
    transition: background-color 120ms ease;
  }

  .call-chip__glyph {
    transform: none !important;
    filter: none !important;
  }

  .call-chip[data-pressed] {
    transform: none;
  }
}

```

## Notes for this project

Dependencies: icons come from `@hugeicons/*`, which is **not installed**. Rebuild the glyph map with
`lucide-react` (`Terminal`, `File`, `Search`, `Pencil`, `Check`, `RotateCcw`).

Good fits: nothing on the public portfolio as shipped. This is an AI-agent tool-call chip; the site
has no agent and no tool calls. If a "now building" or "latest run" strip is ever added to `/about`,
it may be used only with a real, current pipeline result.

Before it could ship here:

1. **Rank 2 — the fill is not progress.** `expectedMs` runs the bar to a 90% park and holds it, so the
   fill is a decorative estimate, not a measurement. Rendering it next to a real "done" state implies
   measured progress. If it ships, either drive it from real progress or label the chip as an
   animation.
2. **Rank 2 — `name="bash"`, `argument="npm test"` and the whole tool-call framing are demo copy.**
   A portfolio must not show a fake command, a fake build time or a fake "done".
3. **Rank 3 — the retry button has no visible focus.** `.call-chip__retry` sets `outline: none` and
   there is no `:focus-visible` rule on it, so a keyboard user who tabs to the failed chip sees
   nothing. Add a focus ring using `--ring`; the chip itself is `role="status"`, not focusable.
4. **Rank 3 — `role="status"` plus a per-frame timer.** The timer, name and argument are
   `aria-hidden`, and the announcement comes from the visually hidden `.call-chip__sr` that changes on
   status only. That is the correct split — keep the timer out of the live region or it will read
   every frame.
5. **Rank 3 — `aria-busy` on the live region.** While running, `aria-busy` suppresses announcements;
   when it flips false the region is read. Acceptable, but it means the start of a run is silent. A
   short "running" status is friendlier.
6. **Rank 3 — reduced motion is read at call time, not subscribed.** `reduceMotion()` is a fresh
   `matchMedia` read on each transition, which is fine, and the timer falls back to a 100ms interval.
   The CSS block removes the glyph roll, the shake and the clip wash. Good.
7. **Rank 3 — the shake uses `composite: 'add'` on the root transform.** It can stack with a parent
   transform and it is cancelled on unmount. Fine, but a shake on an error is decorative; never make
   the error state depend on it.
8. **Rank 3 — the timer text is `min-width: 6ch` and tabular.** That stops width jitter. Keep it.
9. **Rank 1 — arguments are public.** A real `argument` could contain a path, a token, an email or a
   customer id. Anything rendered in the chip is public; never feed it a shell command with secrets.
10. **Layout.** Height comes from `size` and everything else from it; the chip is `inline-flex` with
    `white-space: nowrap`, so a long argument overflows its parent rather than truncating. Add a
    `max-width` and `text-overflow: ellipsis` on the argument if a real one is ever shown.
