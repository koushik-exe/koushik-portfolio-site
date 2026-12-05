# PeekRating

- **Category:** forms
- **Source:** React Bits — <https://reactbits.dev> (component: PeekRating)
- **Collection:** React Bits (reactbits.dev)
- **Stored:** 2026-12-05
- **Dependencies:** `@hugeicons/react`, `@hugeicons/core-free-icons` — **not installed** (replace with `lucide-react`)
- **Status:** reference only — stored, not rebuilt in `src/` yet.

A star rating that previews before it commits: hovering lifts and magnifies the glyphs up to the
pointer and shows a label tip; clicking pops the chosen glyph. Arrow keys, Home/End and Backspace
work as a radio group, and a second click on the current value clears it.

## Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | number | undefined | Controlled rating, from 0 to count. |
| defaultValue | number | 0 | Initial rating when uncontrolled. |
| onChange | (value: number) => void | - | Called when a rating is committed by click, release or keyboard. |
| onPreview | (value: number | null) => void | - | Called on every slot crossing while previewing, and with null when the preview clears. |
| count | number | 5 | Number of glyphs. |
| shape | "star" | "heart" | "bolt" | "star" | Built-in glyph shape. |
| icon | ReactNode | undefined | Custom glyph that replaces the built-in shape. |
| labels | string[] | [] | One label per glyph, shown in the tip while previewing. Without labels the tip shows the number. |
| activeColor | string | "#f5b400" | Colour of lit glyphs and of the focus ring. |
| idleColor | string | "#52525b" | Colour of unlit glyphs. |
| tipColor | string | "#27272a" | Background of the tip that follows the pointer. |
| tipTextColor | string | "#f5f5f5" | Text colour of the tip. |
| size | number | 28 | Glyph size in pixels; spacing and the tip scale with it. |
| lift | number | 6 | How far previewed glyphs rise, in pixels. 0 makes the preview colour-only. |
| magnify | number | 1.15 | Scale of the glyph under the pointer. |
| riseDuration | number | 320 | Duration in milliseconds of each glyph’s rise and fall, and of the tip’s hop. |
| popScale | number | 1.3 | Peak scale of the pop on the committed glyph. 1 disables it. |
| showTip | boolean | true | Shows the tip above the pointer glyph while previewing. |
| allowClear | boolean | true | Clicking the current rating again, or Backspace, clears it to 0. |
| readOnly | boolean | false | Display only: no preview, no pop, announced as an image. |
| disabled | boolean | false | Dims the control and ignores input. |
| ariaLabel | string | "Rating" | Accessible name of the radio group. |
| className | string | "" | Extra classes for the root element. |

## Source code

```jsx
'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { FavouriteIcon, FlashIcon, StarIcon } from '@hugeicons/core-free-icons';

import './PeekRating.css';

const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
const SHAPES = { star: StarIcon, heart: FavouriteIcon, bolt: FlashIcon };

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const reducedMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function PeekRating({
  value: valueProp,
  defaultValue = 0,
  onChange,
  onPreview,
  count = 5,
  shape = 'star',
  icon,
  labels = [],
  activeColor = '#f5b400',
  idleColor = '#52525b',
  tipColor = '#27272a',
  tipTextColor = '#f5f5f5',
  size = 28,
  lift = 6,
  magnify = 1.15,
  riseDuration = 320,
  popScale = 1.3,
  showTip = true,
  allowClear = true,
  readOnly = false,
  disabled = false,
  ariaLabel = 'Rating',
  className = ''
}) {
  const [inner, setInner] = useState(defaultValue);
  const value = clamp(valueProp ?? inner, 0, count);
  const interactive = !readOnly && !disabled;

  const rootRef = useRef(null);
  const rowRef = useRef(null);
  const tipEl = useRef(null);
  const starEls = useRef([]);
  const liftEls = useRef([]);
  const glyphEls = useRef([]);
  const st = useRef({ hover: null, pressing: false, pointerId: null, settled: false, rect: null, rtl: false });

  const paint = () => {
    const { hover, settled, rtl } = st.current;
    const previewing = hover !== null && !settled;
    const shown = previewing ? hover + 1 : value;
    const still = reducedMotion();

    for (let i = 0; i < count; i++) {
      const liftEl = liftEls.current[i];
      const glyphEl = glyphEls.current[i];
      if (!liftEl || !glyphEl) continue;
      const lifted = previewing && !still && i <= hover;
      liftEl.style.transform = lifted
        ? `translateY(${-lift}px) scale(${i === hover ? magnify : 1})`
        : 'translateY(0px) scale(1)';
      glyphEl.dataset.lit = i < shown;
    }

    const tip = tipEl.current;
    if (!tip) return;
    if (previewing && showTip) {
      const row = rowRef.current;
      const slot = row ? row.clientWidth / count : size;
      const visual = rtl ? count - 1 - hover : hover;
      const wasHidden = tip.dataset.show !== 'true';
      if (wasHidden) tip.style.transition = 'none';
      tip.textContent = labels[hover] ?? String(hover + 1);
      tip.style.transform = `translate(calc(${slot * (visual + 0.5)}px - 50%), 0)`;
      if (wasHidden) {
        void tip.offsetWidth;
        tip.style.transition = '';
      }
      tip.dataset.show = 'true';
    } else {
      tip.dataset.show = 'false';
    }
  };
  useLayoutEffect(paint);

  const setHover = index => {
    if (index === st.current.hover) return;
    st.current.hover = index;
    if (index !== null) st.current.settled = false;
    paint();
    onPreview?.(index === null ? null : index + 1);
  };
  const setHoverRef = useRef(setHover);
  setHoverRef.current = setHover;

  const measure = () => {
    const row = rowRef.current;
    if (!row) return;
    st.current.rect = row.getBoundingClientRect();
    st.current.rtl = getComputedStyle(row).direction === 'rtl';
  };

  const indexAt = (x, y) => {
    const { rect, pressing, rtl } = st.current;
    if (!rect || !rect.width) return null;
    if (pressing && (y < rect.top - size || y > rect.bottom + size)) return null;
    const index = clamp(Math.floor(((x - rect.left) / rect.width) * count), 0, count - 1);
    return rtl ? count - 1 - index : index;
  };

  const commit = (next, pop = true) => {
    if (valueProp === undefined) setInner(next);
    onChange?.(next);
    st.current.settled = true;
    paint();
    const glyph = glyphEls.current[next - 1];
    if (pop && next > 0 && popScale > 1 && glyph && typeof glyph.animate === 'function' && !reducedMotion()) {
      glyph.getAnimations().forEach(animation => animation.cancel());
      glyph.animate(
        [
          { transform: 'scale(1)', easing: EASE_OUT },
          { transform: `scale(${popScale})`, offset: 0.35, easing: EASE_OUT },
          { transform: 'scale(1)' }
        ],
        { duration: 300 }
      );
    }
  };

  const handlePointerEnter = e => {
    if (!interactive || e.pointerType !== 'mouse') return;
    rootRef.current?.removeAttribute('data-instant');
    measure();
  };

  const handlePointerDown = e => {
    if (!interactive || e.button !== 0 || st.current.pointerId !== null) return;
    rootRef.current?.removeAttribute('data-instant');
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    st.current.pointerId = e.pointerId;
    st.current.pressing = true;
    measure();
    setHover(indexAt(e.clientX, e.clientY));
  };

  const handlePointerMove = e => {
    if (!interactive) return;
    const { pressing, pointerId } = st.current;
    if (e.pointerType !== 'mouse' && !pressing) return;
    if (pressing && e.pointerId !== pointerId) return;
    if (!pressing && !st.current.rect) measure();
    setHover(indexAt(e.clientX, e.clientY));
  };

  const endPress = e => {
    const { pressing, pointerId, hover } = st.current;
    if (!pressing || e.pointerId !== pointerId) return;
    st.current.pressing = false;
    st.current.pointerId = null;
    if (e.type === 'pointerup' && hover !== null) {
      const next = hover + 1;
      commit(allowClear && next === value ? 0 : next);
    }
    if (e.pointerType !== 'mouse') setHover(null);
  };

  const handlePointerLeave = () => {
    if (!st.current.pressing) setHover(null);
  };

  const handleKeyDown = e => {
    if (!interactive) return;
    const min = allowClear ? 0 : 1;
    let next;
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowUp':
        next = clamp(value + 1, min, count);
        break;
      case 'ArrowLeft':
      case 'ArrowDown':
        next = clamp(value - 1, min, count);
        break;
      case 'Home':
        next = 1;
        break;
      case 'End':
        next = count;
        break;
      case 'Backspace':
      case 'Delete':
        if (!allowClear) return;
        next = 0;
        break;
      case ' ':
      case 'Enter': {
        const index = starEls.current.indexOf(e.target);
        if (index === -1) return;
        next = allowClear && index + 1 === value ? 0 : index + 1;
        break;
      }
      default:
        return;
    }
    e.preventDefault();
    rootRef.current?.setAttribute('data-instant', 'true');
    st.current.hover = null;
    commit(next, false);
    starEls.current[Math.max(next, 1) - 1]?.focus();
  };

  useEffect(() => {
    const reset = () => {
      st.current.pressing = false;
      st.current.pointerId = null;
      setHoverRef.current(null);
    };
    const onVisibility = () => {
      if (document.hidden) reset();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', reset);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', reset);
    };
  }, []);

  const Star = readOnly ? 'span' : 'button';
  const shapeIcon = SHAPES[shape] || SHAPES.star;
  const tipRoom = interactive && showTip ? Math.round(size * 0.9) : 0;

  return (
    <div
      ref={rootRef}
      role={readOnly ? 'img' : 'radiogroup'}
      aria-label={readOnly ? `${value} of ${count}` : ariaLabel}
      aria-disabled={disabled || undefined}
      className={`peek-rating${className ? ` ${className}` : ''}`}
      style={{
        '--pr-active': activeColor,
        '--pr-idle': idleColor,
        '--pr-tip': tipColor,
        '--pr-tip-text': tipTextColor,
        '--pr-size': `${size}px`,
        '--pr-gap': `${Math.round(size * 0.22)}px`,
        '--pr-room': `${lift + tipRoom}px`,
        '--pr-rise': `${riseDuration}ms`
      }}
      onKeyDown={readOnly ? undefined : handleKeyDown}
    >
      <div
        ref={rowRef}
        className="peek-rating__row"
        onPointerEnter={handlePointerEnter}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endPress}
        onPointerCancel={endPress}
        onLostPointerCapture={endPress}
        onPointerLeave={handlePointerLeave}
      >
        {interactive && showTip ? <span ref={tipEl} className="peek-rating__tip" aria-hidden="true" /> : null}
        {Array.from({ length: count }, (_, i) => {
          const checked = value === i + 1;
          const label = labels[i] ? `${i + 1} of ${count}, ${labels[i]}` : `${i + 1} of ${count}`;
          return (
            <Star
              key={i}
              ref={el => {
                starEls.current[i] = el;
              }}
              type={readOnly ? undefined : 'button'}
              className="peek-rating__star"
              role={readOnly ? undefined : 'radio'}
              aria-checked={readOnly ? undefined : checked}
              aria-label={readOnly ? undefined : label}
              aria-hidden={readOnly || undefined}
              tabIndex={!interactive ? -1 : (value === 0 ? i === 0 : checked) ? 0 : -1}
            >
              <span
                ref={el => {
                  liftEls.current[i] = el;
                }}
                className="peek-rating__lift"
              >
                <span
                  ref={el => {
                    glyphEls.current[i] = el;
                  }}
                  className="peek-rating__glyph"
                >
                  {icon ?? <HugeiconsIcon icon={shapeIcon} size={size} fill="currentColor" strokeWidth={1.5} />}
                </span>
              </span>
            </Star>
          );
        })}
      </div>
    </div>
  );
}

```

## Component CSS

```css
.peek-rating {
  --pr-active: #f5b400;
  --pr-idle: #52525b;
  --pr-tip: #27272a;
  --pr-tip-text: #f5f5f5;
  --pr-size: 28px;
  --pr-gap: 6px;
  --pr-room: 31px;
  --pr-rise: 320ms;
  --pr-ease-out: cubic-bezier(0.23, 1, 0.32, 1);

  display: inline-flex;
  font-family: inherit;
  color: inherit;
}

.peek-rating[aria-disabled='true'] {
  opacity: 0.5;
  pointer-events: none;
}

.peek-rating__row {
  position: relative;
  display: inline-flex;
  align-items: flex-end;
  padding-top: var(--pr-room);
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
}

.peek-rating__star {
  display: grid;
  place-items: center;
  width: calc(var(--pr-size) + var(--pr-gap));
  height: calc(var(--pr-size) + 8px);
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  outline: none;
  touch-action: manipulation;
}

@media (hover: hover) and (pointer: fine) {
  .peek-rating__star {
    cursor: pointer;
  }
}

@media (pointer: coarse) {
  .peek-rating__star {
    min-width: 44px;
    min-height: 44px;
  }
}

.peek-rating__star:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--pr-active) 70%, transparent);
  outline-offset: 2px;
  border-radius: 6px;
}

.peek-rating__lift {
  display: block;
  transform: translateY(0) scale(1);
  transform-origin: 50% 100%;
  transition: transform var(--pr-rise) var(--pr-ease-out);
}

.peek-rating__glyph {
  display: block;
  width: var(--pr-size);
  height: var(--pr-size);
  color: var(--pr-idle);
  transition: color 160ms ease;
}

.peek-rating__glyph > svg {
  display: block;
  width: 100%;
  height: 100%;
}

.peek-rating__glyph[data-lit='true'] {
  color: var(--pr-active);
}

.peek-rating__tip {
  position: absolute;
  top: 0;
  left: 0;
  display: inline-flex;
  align-items: center;
  height: calc(var(--pr-size) * 0.6);
  padding: 0 calc(var(--pr-size) * 0.3);
  border-radius: 999px;
  background: var(--pr-tip);
  color: var(--pr-tip-text);
  font-size: calc(var(--pr-size) * 0.38);
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.01em;
  white-space: nowrap;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.18);
  opacity: 0;
  pointer-events: none;
  transition:
    transform var(--pr-rise) var(--pr-ease-out),
    opacity 180ms ease;
}

.peek-rating__tip[data-show='true'] {
  opacity: 1;
}

.peek-rating[data-instant='true'] .peek-rating__lift,
.peek-rating[data-instant='true'] .peek-rating__glyph,
.peek-rating[data-instant='true'] .peek-rating__tip {
  transition-duration: 0ms;
}

@media (prefers-reduced-motion: reduce) {
  .peek-rating__lift {
    transition: none;
  }

  .peek-rating__tip {
    transition: opacity 180ms ease;
  }
}

```

## Notes for this project

Dependencies: the built-in glyphs (`StarIcon`, `FavouriteIcon`, `FlashIcon`) come from
`@hugeicons/*`, which is **not installed**; use `lucide-react`'s `Star`, `Heart`, `Zap`.

Good fits: a "was this case study useful?" control on `/blog/[slug]` or a project page. **Not** a
testimonial rating, and not a star rating on `/testimonials`.

Before it could ship here:

1. **Rank 2 — a rating is social proof.** Shipping a star control with no real submissions, or
   seeding it with a default value, invents a rating. Either collect real, moderated responses in the
   database (with a rate limit and no public per-person attribution) or do not ship the component.
2. **Rank 3 — it is a radiogroup, not native radios.** `role="radiogroup"` with `role="radio"`,
   `aria-checked`, roving `tabIndex` and arrow keys is implemented properly, including Home/End and
   Backspace-to-clear. Rebuilding with real `<input type="radio">` would still be the safer choice for
   form semantics — the current version cannot be submitted in a native form.
3. **Rank 3 — Space/Enter is handled twice.** The stars are `<button>`s, so the browser fires a click
   on Space; the root `onKeyDown` also intercepts `' '`/`'Enter'` and commits. There is no `onClick`
   on the star, so it settles on one path — but it is fragile. Pick one: either buttons with
   `onClick`, or `div role="radio"` with a key handler.
4. **Rank 3 — hover preview has no focus counterpart.** `handlePointerEnter` only accepts
   `pointerType === 'mouse'`, so keyboard users never see the lift or the tip. That is fine (the tip
   is decorative and `aria-hidden`), but the `onPreview` callback will fire for mouse and not for
   keyboard — do not build logic on it.
5. **Rank 3 — `activeColor` contrast.** `#f5b400` amber on paper is about 1.9:1. A star is a
   graphical object, so it needs 3:1 against the adjacent colour; the amber fails on white. Use
   `--primary` or a darker gold, and check the unlit `--pr-idle` too.
6. **Rank 3 — reduced motion is read per interaction.** `reducedMotion()` is called in `paint` and
   `commit`, and the CSS removes the lift transition. Correct pattern; keep it.
7. **Rank 3 — the tip follows the pointer and can leave the control.** It is positioned from the row
   width, clamped by index, and `aria-hidden`. Fine. Do not put essential copy in it.
8. **Rank 3 — `readOnly` swaps the root to `role="img"` with "3 of 5".** Reasonable, but each star
   then gets `aria-hidden` and no role — the whole control becomes one image. If the value is
   important, expose it as real text too.
9. **Rank 1 — ratings are visitor data.** Store the value without an identity, rate-limit the endpoint,
   and never show who rated what. Do not let a rating collect a comment with an email address.
10. **Layout.** `--pr-room` reserves `lift + 0.9 × size` above the row for the tip; if you disable the
    lift, the row still reserves it. On coarse pointers each star is forced to 44px, so five stars plus
    gaps is about 250px — fits 375px, but check with six or more.
11. **Bug — `starEls.current[Math.max(next, 1) - 1]?.focus()`** runs before React re-renders the new
    roving tabIndex. `focus()` still works on a `-1` element, but the subsequent tab order can land on
    the old star. Move focus in a layout effect.
