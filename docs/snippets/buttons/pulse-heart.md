# PulseHeart

- **Category:** buttons
- **Source:** React Bits — <https://reactbits.dev> (component: PulseHeart)
- **Collection:** React Bits (reactbits.dev)
- **Stored:** 2026-12-05
- **Dependencies:** `@hugeicons/core-free-icons` — **not installed** (replace with `lucide-react`)
- **Status:** reference only — stored, not rebuilt in `src/` yet.

A like button in a pill. On press the glyph shrinks to a point at 40% of the run, swaps to the filled
state, and rebounds past rest with an overshoot while the pill dips under it. The count rolls one
glyph per press like an odometer.

## Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| liked | boolean | undefined | Controlled state. Changes from outside land without a run. |
| defaultLiked | boolean | false | Initial state when uncontrolled. |
| count | number | 0 | The number shown; a press adds or removes one. Rolls one glyph per press. For a multi-digit odometer with places and decimals, use Counter. |
| onChange | (liked: boolean, count: number) => void | - | Called on every press with the new state and count. |
| showCount | boolean | true | Shows the count; off collapses the pill to a circle. |
| icon | "heart" | "star" | "thumb" | ReactNode | "heart" | Built-in glyph, or a custom element. |
| idleOutline | boolean | true | Draws the idle glyph as an outline. Off draws it as a muted solid. |
| size | number | 40 | Glyph size in pixels; padding, gap and count size derive from it. |
| corner | number | 32 | Pill corner radius in pixels. |
| likedColor | string | "#ff4d6d" | Colour after the flip, and of the hover tint and focus ring. |
| idleColor | string | "#8b8b93" | Colour before the flip. |
| pillColor | string | "#232326" | Background of the pill that beats under the glyph. |
| textColor | string | "#f5f5f5" | Colour of the count. |
| duration | number | 560 | Length of the whole run in milliseconds; the flip is always at 40% of it. |
| dotSize | number | 0.3 | How small the glyph gets at the flip, as a fraction of its size. |
| overshoot | number | 1.7 | How far the glyph rebounds past rest on the way back. 0 lands without a rebound. |
| beat | number | 3 | Percent the pill dips at the flip. |
| rollDuration | number | 350 | How long the changed glyph of the count takes to roll, in milliseconds. |
| disabled | boolean | false | Dims the button and ignores input. |
| label | string | "Like" | Accessible name; the count is appended to it. |
| className | string | "" | Extra classes for the button. |

## Source code

```jsx
'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { FavouriteIcon, StarIcon, ThumbsUpIcon } from '@hugeicons/core-free-icons';

import './PulseHeart.css';

const OUT = 0.4;
const ICONS = { heart: FavouriteIcon, star: StarIcon, thumb: ThumbsUpIcon };

const back = (k, c) => {
  const u = k - 1;
  return 1 + (c + 1) * u ** 3 + c * u ** 2;
};
const swellOf = (t, c) => (t <= 0 ? 0 : t < OUT ? 1 - (1 - t / OUT) ** 3 : 1 - back((t - OUT) / (1 - OUT), c));
const format = n => new Intl.NumberFormat().format(n);
const reducedMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function PulseHeart({
  liked: likedProp,
  defaultLiked = false,
  count = 0,
  onChange,
  showCount = true,
  icon = 'heart',
  idleOutline = true,
  size = 40,
  corner = 32,
  likedColor = '#ff4d6d',
  idleColor = '#8b8b93',
  pillColor = '#232326',
  textColor = '#f5f5f5',
  duration = 560,
  dotSize = 0.3,
  overshoot = 1.7,
  beat = 3,
  rollDuration = 350,
  disabled = false,
  label = 'Like',
  className = ''
}) {
  const controlled = likedProp !== undefined;
  const [inner, setInner] = useState(defaultLiked);
  const [total, setTotal] = useState(count);
  const liked = controlled ? likedProp : inner;
  const [shown, setShown] = useState({ liked, count });
  const [roll, setRoll] = useState(null);

  const rootRef = useRef(null);
  const pillRef = useRef(null);
  const heartRef = useRef(null);
  const glyphRef = useRef(null);
  const rollRef = useRef(null);
  const raf = useRef(0);
  const rollTimer = useRef(0);
  const viaPointer = useRef(false);
  const shownRef = useRef(shown);
  const logical = useRef({ liked, count: total });
  logical.current = { liked, count: total };
  const cfg = useRef({ duration, dotSize, overshoot, beat, rollDuration });
  cfg.current = { duration, dotSize, overshoot, beat, rollDuration };

  useEffect(() => {
    setTotal(count);
  }, [count]);

  useEffect(() => {
    if (raf.current) return;
    if (shownRef.current.liked === liked && shownRef.current.count === total) return;
    shownRef.current = { liked, count: total };
    setShown(shownRef.current);
  }, [liked, total]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || root.dataset.instant === undefined) return;
    root.getBoundingClientRect();
    delete root.dataset.instant;
  }, [shown]);

  useLayoutEffect(() => {
    const el = rollRef.current;
    if (!el || !roll) return;
    el.style.transition = 'none';
    el.style.transform = `translateY(${roll.up ? '0' : '-1em'})`;
    el.getBoundingClientRect();
    el.style.transition = '';
    el.style.transform = `translateY(${roll.up ? '-1em' : '0'})`;
  }, [roll]);

  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current);
      clearTimeout(rollTimer.current);
    },
    []
  );

  const startRoll = (from, to) => {
    if (from === to) return;
    const a = format(from);
    const b = format(to);
    const changed = a.length === b.length ? [...b].flatMap((ch, i) => (ch !== a[i] ? [i] : [])) : [];
    setRoll({ a, b, at: changed.length === 1 ? changed[0] : -1, up: to > from });
    clearTimeout(rollTimer.current);
    rollTimer.current = setTimeout(() => setRoll(null), cfg.current.rollDuration);
  };

  const run = (nextLiked, nextCount) => {
    const root = rootRef.current;
    const heart = heartRef.current;
    const pill = pillRef.current;
    if (!root || !heart || !pill) return;
    const glyph = glyphRef.current;
    root.dataset.running = '';
    let swapped = false;
    let prev = 0;
    const t0 = performance.now();
    const tick = now => {
      const { duration: D, dotSize: dot, overshoot: c, beat: B } = cfg.current;
      const t = Math.min(1, (now - t0) / D);
      const step = prev ? now - prev : 1000 / 60;
      prev = now;
      const s = swellOf(t, c);
      const k = 1 - (1 - dot) * s;
      if (glyph) glyph.setAttribute('transform', `translate(12 12) scale(${k}) translate(-12 -12)`);
      else heart.style.transform = `scale(${k})`;
      pill.style.transform = `scale(${1 - (B / 100) * s})`;
      if (!swapped && t + step / 2 / D >= OUT) {
        swapped = true;
        root.dataset.liked = String(nextLiked);
        startRoll(shownRef.current.count, nextCount);
        shownRef.current = { liked: nextLiked, count: nextCount };
        setShown(shownRef.current);
      }
      if (t < 1) {
        raf.current = requestAnimationFrame(tick);
        return;
      }
      raf.current = 0;
      if (glyph) glyph.removeAttribute('transform');
      heart.style.transform = '';
      pill.style.transform = '';
      delete root.dataset.running;
      const l = logical.current;
      if (l.liked !== shownRef.current.liked || l.count !== shownRef.current.count) {
        shownRef.current = { liked: l.liked, count: l.count };
        setShown(shownRef.current);
      }
    };
    raf.current = requestAnimationFrame(tick);
  };

  const handlePointerDown = e => {
    if (e.button !== 0 || disabled) return;
    viaPointer.current = true;
    if (!reducedMotion() && rootRef.current) rootRef.current.dataset.pressed = '';
  };
  const handlePointerUp = () => {
    if (rootRef.current) delete rootRef.current.dataset.pressed;
  };
  const handlePointerCancel = () => {
    viaPointer.current = false;
    handlePointerUp();
  };
  const handleKeyDown = () => {
    viaPointer.current = false;
  };
  const handleClick = e => {
    if (disabled || raf.current) return;
    const pointer = viaPointer.current && e.detail !== 0;
    viaPointer.current = false;
    const nextLiked = !liked;
    const nextCount = total + (nextLiked ? 1 : -1);
    if (!controlled) setInner(nextLiked);
    setTotal(nextCount);
    onChange?.(nextLiked, nextCount);
    if (pointer && !reducedMotion()) run(nextLiked, nextCount);
    else if (rootRef.current) rootRef.current.dataset.instant = '';
  };

  const paths = typeof icon === 'string' ? ICONS[icon] || ICONS.heart : null;
  const text = format(shown.count);
  const cells = roll
    ? roll.at === -1
      ? [{ top: roll.up ? roll.a : roll.b, bottom: roll.up ? roll.b : roll.a }]
      : [...roll.b].map((ch, i) =>
          i === roll.at ? { top: roll.up ? roll.a[i] : ch, bottom: roll.up ? ch : roll.a[i] } : { ch }
        )
    : [...text].map(ch => ({ ch }));

  return (
    <button
      ref={rootRef}
      type="button"
      aria-pressed={liked}
      disabled={disabled}
      data-liked={String(shown.liked)}
      data-solid={idleOutline ? undefined : ''}
      data-no-count={showCount ? undefined : ''}
      className={`pulse-heart${className ? ` ${className}` : ''}`}
      style={{
        '--ph-size': `${size}px`,
        '--ph-corner': `${corner}px`,
        '--ph-pill': pillColor,
        '--ph-idle': idleColor,
        '--ph-liked': likedColor,
        '--ph-text': textColor,
        '--ph-roll': `${rollDuration}ms`,
        '--ph-stroke': `${(1.5 * size) / 24}px`
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
    >
      <span ref={pillRef} className="pulse-heart__pill">
        <span ref={heartRef} className="pulse-heart__heart" aria-hidden="true">
          {paths ? (
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <g ref={glyphRef}>
                {paths.map(([, attrs]) => (
                  <path key={String(attrs.key)} d={String(attrs.d)} vectorEffect="non-scaling-stroke" />
                ))}
              </g>
            </svg>
          ) : (
            icon
          )}
        </span>
        {showCount ? (
          <span className="pulse-heart__count" aria-hidden="true">
            {cells.map((cell, i) =>
              'ch' in cell ? (
                <span key={`c${i}`}>{cell.ch}</span>
              ) : (
                <span key={`r${i}`} className="pulse-heart__slot">
                  <span ref={rollRef} className="pulse-heart__roll">
                    <span>{cell.top}</span>
                    <span>{cell.bottom}</span>
                  </span>
                </span>
              )
            )}
          </span>
        ) : null}
        <span className="pulse-heart__sr">{showCount ? `${label}, ${format(total)}` : label}</span>
      </span>
    </button>
  );
}

```

## Component CSS

```css
.pulse-heart {
  --ph-size: 40px;
  --ph-corner: 32px;
  --ph-pill: #232326;
  --ph-idle: #8b8b93;
  --ph-liked: #ff4d6d;
  --ph-text: #f5f5f5;
  --ph-roll: 350ms;
  --ph-stroke: 2.5px;
  --ph-ease-out: cubic-bezier(0.23, 1, 0.32, 1);

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ph-corner);
  background: none;
  color: var(--ph-text);
  font-family: inherit;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  outline: none;
  transition: transform 160ms var(--ph-ease-out);
}

.pulse-heart[data-pressed] {
  transform: scale(0.97);
}

.pulse-heart:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--ph-liked) 60%, transparent);
  outline-offset: 3px;
}

.pulse-heart:disabled {
  opacity: 0.55;
  cursor: default;
}

.pulse-heart__pill {
  display: inline-flex;
  align-items: center;
  gap: calc(var(--ph-size) * 0.25);
  padding: calc(var(--ph-size) * 0.3);
  padding-inline-end: calc(var(--ph-size) * 0.4);
  border-radius: var(--ph-corner);
  background: var(--ph-pill);
  transform-origin: center;
}

.pulse-heart[data-no-count] .pulse-heart__pill {
  padding-inline-end: calc(var(--ph-size) * 0.3);
}

.pulse-heart__heart {
  display: block;
  width: var(--ph-size);
  height: var(--ph-size);
  color: var(--ph-idle);
  transform-origin: center;
  transition: color 160ms ease;
}

.pulse-heart__heart svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  fill: none;
  stroke: currentColor;
  stroke-width: var(--ph-stroke);
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pulse-heart[data-solid] .pulse-heart__heart svg,
.pulse-heart[data-liked='true'] .pulse-heart__heart svg {
  fill: currentColor;
}

.pulse-heart[data-liked='true'] .pulse-heart__heart {
  color: var(--ph-liked);
}

.pulse-heart[data-running] .pulse-heart__heart,
.pulse-heart[data-instant] .pulse-heart__heart {
  transition: none;
}

@media (hover: hover) and (pointer: fine) {
  .pulse-heart:not([data-liked='true']):not(:disabled):hover .pulse-heart__heart {
    color: color-mix(in srgb, var(--ph-idle) 45%, var(--ph-liked));
  }
}

.pulse-heart__count {
  display: inline-flex;
  font-size: calc(var(--ph-size) * 0.5);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.1px;
  font-variant-numeric: tabular-nums;
  color: var(--ph-text);
}

.pulse-heart__count > span {
  display: block;
  height: 1em;
}

.pulse-heart__slot {
  position: relative;
  overflow: hidden;
}

.pulse-heart__roll {
  display: flex;
  flex-direction: column;
  transition: transform var(--ph-roll) var(--ph-ease-out);
}

.pulse-heart__roll > span {
  display: block;
  height: 1em;
  line-height: 1;
}

.pulse-heart__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@media (pointer: coarse) {
  .pulse-heart {
    min-width: 44px;
    min-height: 44px;
  }
}

@media (prefers-contrast: more) {
  .pulse-heart__pill {
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ph-text) 25%, transparent);
  }
}

@media (prefers-reduced-motion: reduce) {
  .pulse-heart {
    transition: none;
  }

  .pulse-heart__heart {
    transition: color 200ms ease;
  }

  .pulse-heart__roll {
    transition: none;
  }
}

```

## Notes for this project

Dependencies: the three built-in glyphs come from `@hugeicons/core-free-icons`, which is **not
installed**; use `lucide-react`'s `Heart`, `Star`, `ThumbsUp`. A custom `icon` node needs no package.

Good fits: nothing on the public portfolio as a "like" counter. A reaction button only belongs here
if there is a real, persisted count behind it (a "was this helpful" control on `/blog` would need an
API and a database table), otherwise it is fabricated social proof.

Before it could ship here:

1. **Rank 2 — the count is the product.** `count={1204}` and the +1/−1 roll present a number as if it
   were measured. Without a real store this is invented engagement. Ship it with zero/absent counts,
   or wire it to a real table and make the endpoint rate-limited.
2. **Rank 3 — the accessible name is the count.** The `<span class="pulse-heart__sr">` inside the
   button makes the name "Like, 1,204", and `aria-pressed` carries state. That is a valid toggle. But
   the name changes on every press, which is not reliably announced; add `aria-live="polite"` on the
   sr text or an `aria-label` that updates with a short state word.
3. **Rank 3 — the roll is decorative and correctly skipped under reduce.** `run()` is only called for
   pointer input with motion allowed, the CSS zeroes the roll transition, and the swap is instant.
   Keep all three guards.
4. **Rank 3 — the glyph shadowing.** `data-liked` drives the fill and colour from `--ph-liked`, but the
   idle colour `#8b8b93` on the pill `#232326` is a 3.9:1 graphical contrast — just under 3:1? Check
   it: the outline glyph is a graphic that must hit 3:1; it does. The count at `#f5f5f5` is fine.
   Replace the hex props with tokens anyway.
5. **Rank 3 — `aria-pressed` and `data-liked` can disagree for one frame.** `run()` writes
   `root.dataset.liked` at 40% of the animation, while `aria-pressed` follows `liked` immediately.
   That is the intended visual flip, but it means the DOM state attribute lags the ARIA state. Fine
   for a decoration; do not read `data-liked` as the source of truth.
6. **Rank 3 — double activation is blocked.** `if (raf.current) return` in the click handler prevents a
   second press during the run. Good; keep it, and keep the 160ms press scale.
7. **Rank 3 — `prefers-contrast: more` adds a pill outline.** Keep that block; it is the only contrast
   affordance in the batch.
8. **Rank 1 — likes are personal data.** If this ever persists per visitor, the row ties a person to a
   post. Do not use an email, an IP or a fingerprint as the key, and do not show who liked what.
9. **Layout.** The pill grows with the count and `showCount={false}` collapses it to a circle. At 44px
   on coarse pointers it meets the touch-target minimum; check the pill's `corner` stays pill-shaped
   when `size` grows.
10. **Bug — the count prop is mirrored into `total` state.** A change to `count` mid-run is picked up
    by the `logical` ref at the end of the run, but an external change during the run can be applied
    twice. Keep `count` controlled and derive the displayed number where possible.
