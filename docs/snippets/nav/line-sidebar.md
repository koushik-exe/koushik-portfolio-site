# LineSidebar

- **Category:** nav
- **Source:** React Bits — <https://reactbits.dev> (component: LineSidebar)
- **Collection:** React Bits (reactbits.dev)
- **Stored:** 2026-12-05
- **Dependencies:** none
- **Status:** reference only — stored, not rebuilt in `src/` yet.

A vertical section index with leading marker lines. Items slide, brighten and grow a tick as the
cursor comes near, and the active item stays lit. Rendered with a single rAF loop so colour, shift
and scale stay in step.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| items | string[] | sample sections | Labels in the sidebar. |
| accentColor | string | '#A855F7' | Colour items and markers shift toward near the cursor. |
| textColor | string | '#c4c4c4' | Resting colour of the labels. |
| markerColor | string | '#6c6c6c' | Resting colour of the leading lines. |
| showIndex | boolean | true | Show the zero-padded index before each label. |
| showMarker | boolean | true | Show the marker lines and short ticks. |
| proximityRadius | number | 100 | Vertical distance in px within which the cursor influences an item. |
| maxShift | number | 30 | Maximum horizontal shift at full proximity, in px. |
| falloff | 'linear' \| 'smooth' \| 'sharp' | 'smooth' | Curve mapping cursor distance to the effect. |
| markerLength | number | 60 | Length of the marker line in px. |
| markerGap | number | 0 | Gap between the labels and the markers, in px. |
| tickScale | number | 0.5 | Length of the between-item ticks as a fraction of `markerLength`. |
| scaleTick | boolean | true | Grow the between-item ticks with proximity too. |
| itemGap | number | 20 | Vertical gap between items, in px. |
| fontSize | number | 1.1 | Label font size in rem. |
| smoothing | number | 100 | Transition duration for the proximity response, in ms. |
| defaultActive | number \| null | null | Index selected on mount. |
| onItemClick | (index, label) => void | - | Called when an item is clicked; it also becomes active. |
| className | string | '' | Additional classes for the wrapper. |

## Source code

```jsx
'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import './LineSidebar.css';

const FALLOFF_CURVES = {
  linear: p => p,
  smooth: p => p * p * (3 - 2 * p),
  sharp: p => p * p * p
};

const DEFAULT_ITEMS = [
  'Overview',
  'Components',
  'Animations',
  'Backgrounds',
  'Showcase',
  'Playground',
  'Templates',
  'Changelog',
  'Community',
  'Resources',
  'Documentation',
  'Support'
];

const LineSidebar = ({
  items = DEFAULT_ITEMS,
  accentColor = '#A855F7',
  textColor = '#c4c4c4',
  markerColor = '#6c6c6c',
  showIndex = true,
  showMarker = true,
  proximityRadius = 100,
  maxShift = 30,
  falloff = 'smooth',
  markerLength = 60,
  markerGap = 0,
  tickScale = 0.5,
  scaleTick = true,
  itemGap = 20,
  fontSize = 1.1,
  smoothing = 100,
  defaultActive = null,
  onItemClick,
  className = ''
}) => {
  const listRef = useRef(null);
  const itemRefs = useRef([]);
  const targetsRef = useRef([]);
  const currentRef = useRef([]);
  const rafRef = useRef(null);
  const lastRef = useRef(0);
  const activeRef = useRef(defaultActive);
  const smoothingRef = useRef(smoothing);
  const [activeIndex, setActiveIndex] = useState(defaultActive);

  activeRef.current = activeIndex;
  smoothingRef.current = smoothing;

  // Single rAF loop that eases every item's --effect toward its target using
  // frame-rate independent exponential smoothing, so color, shift and scale
  // all move together without staggering CSS transitions.
  const runFrame = useCallback(now => {
    const dt = Math.min((now - lastRef.current) / 1000, 0.05);
    lastRef.current = now;
    const tau = Math.max(smoothingRef.current, 1) / 1000;
    const k = 1 - Math.exp(-dt / tau);

    let moving = false;
    const items = itemRefs.current;
    for (let i = 0; i < items.length; i++) {
      const el = items[i];
      if (!el) continue;
      const target = Math.max(targetsRef.current[i] || 0, activeRef.current === i ? 1 : 0);
      const cur = currentRef.current[i] || 0;
      const next = cur + (target - cur) * k;
      const settled = Math.abs(target - next) < 0.0015;
      const value = settled ? target : next;
      currentRef.current[i] = value;
      el.style.setProperty('--effect', value.toFixed(4));
      if (!settled) moving = true;
    }

    rafRef.current = moving ? requestAnimationFrame(runFrame) : null;
  }, []);

  const startLoop = useCallback(() => {
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
    }

    lastRef.current = performance.now();
    rafRef.current = requestAnimationFrame(runFrame);
  }, [runFrame]);

  const handlePointerMove = useCallback(
    e => {
      const list = listRef.current;
      if (!list) return;
      const rect = list.getBoundingClientRect();
      const pointerY = e.clientY - rect.top;
      const ease = FALLOFF_CURVES[falloff] ?? FALLOFF_CURVES.linear;
      const items = itemRefs.current;
      for (let i = 0; i < items.length; i++) {
        const el = items[i];
        if (!el) continue;
        const center = el.offsetTop + el.offsetHeight / 2;
        const distance = Math.abs(pointerY - center);
        targetsRef.current[i] = ease(Math.max(0, 1 - distance / proximityRadius));
      }
      startLoop();
    },
    [falloff, proximityRadius, startLoop]
  );

  const handlePointerLeave = useCallback(() => {
    targetsRef.current = targetsRef.current.map(() => 0);
    startLoop();
  }, [startLoop]);

  const handleClick = useCallback(
    (index, label) => {
      setActiveIndex(index);
      onItemClick?.(index, label);
    },
    [onItemClick]
  );

  useEffect(() => {
    startLoop();
  }, [activeIndex, startLoop]);

  useEffect(
    () => () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    },
    []
  );

  return (
    <nav
      className={`line-sidebar${showMarker ? ' line-sidebar--markers' : ''}${scaleTick ? ' line-sidebar--scale-tick' : ''}${className ? ` ${className}` : ''}`}
      style={{
        '--accent-color': accentColor,
        '--text-color': textColor,
        '--marker-color': markerColor,
        '--marker-length': `${markerLength}px`,
        '--marker-gap': `${markerGap}px`,
        '--tick-scale': tickScale,
        '--max-shift': `${maxShift}px`,
        '--item-gap': `${itemGap}px`,
        '--font-size': `${fontSize}rem`,
        '--smoothing': `${smoothing}ms`
      }}
    >
      <ul ref={listRef} className="line-sidebar__list" onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave}>
        {items.map((label, index) => (
          <li
            key={`${label}-${index}`}
            ref={el => {
              itemRefs.current[index] = el;
            }}
            className="line-sidebar__item"
            aria-current={activeIndex === index ? 'true' : undefined}
            onClick={() => handleClick(index, label)}
          >
            {showMarker && <span className="line-sidebar__marker" aria-hidden="true" />}
            <span className="line-sidebar__label">
              {showIndex && <span className="line-sidebar__index">{String(index + 1).padStart(2, '0')}</span>}
              <span className="line-sidebar__text">{label}</span>
            </span>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default LineSidebar;
```

## Component CSS

```css
.line-sidebar {
  --accent-color: #a855f7;
  --text-color: #c4c4c4;
  --marker-color: #6c6c6c;
  --marker-length: 60px;
  --marker-gap: 0px;
  --tick-scale: 0.5;
  --max-shift: 30px;
  --item-gap: 20px;
  --font-size: 1.1rem;
  --smoothing: 100ms;

  position: relative;
  display: flex;
  justify-content: flex-start;
}

.line-sidebar--markers {
  padding-left: calc(var(--marker-length) + var(--marker-gap));
}

.line-sidebar__list {
  list-style: none;
  margin: 0;
  padding: 1rem 0;
  display: flex;
  flex-direction: column;
  gap: var(--item-gap);
}

/* --effect (0..1) is driven per item by a rAF lerp in JS, so every derived
   property below reads the same continuously-animating value and stays in
   step, with no CSS transitions to stagger. */
.line-sidebar__item {
  position: relative;
  cursor: pointer;
}

/* Widen the pointer target so items react a touch before the cursor arrives */
.line-sidebar__item::before {
  content: '';
  position: absolute;
  inset: -6px -48px;
}

.line-sidebar__label {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  font-size: var(--font-size);
  line-height: 1.2;
  color: color-mix(in srgb, var(--accent-color) calc(var(--effect, 0) * 100%), var(--text-color));
  transform: translateX(calc(var(--effect, 0) * var(--max-shift)));
}

.line-sidebar__index {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  margin-right: 0.6rem;
  font-size: 0.85em;
  opacity: calc(0.55 + var(--effect, 0) * 0.45);
}

.line-sidebar__marker {
  position: absolute;
  top: 50%;
  left: calc(-1 * var(--marker-length) - var(--marker-gap));
  height: 1px;
  width: var(--marker-length);
  background-color: color-mix(in srgb, var(--accent-color) calc(var(--effect, 0) * 100%), var(--marker-color));
  transform-origin: left center;
  transform: translateY(-50%) scaleX(calc(0.7 + var(--effect, 0) * 0.5));
}

/* Short static tick centered in the gap between two menu items */
.line-sidebar--markers .line-sidebar__item:not(:last-child)::after {
  content: '';
  position: absolute;
  top: calc(100% + var(--item-gap) / 2);
  left: calc(-1 * var(--marker-length) - var(--marker-gap));
  height: 1px;
  width: calc(var(--marker-length) * var(--tick-scale));
  background-color: var(--marker-color);
  opacity: 0.5;
  transform: translateY(-50%);
}

/* When enabled, the in-between ticks grow with cursor proximity too */
.line-sidebar--scale-tick .line-sidebar__item:not(:last-child)::after {
  transform-origin: left center;
  transform: translateY(-50%) scaleX(calc(0.7 + var(--effect, 0) * 0.6));
}
```

## Notes for this project

Dependencies: none.

Good fits: a section index beside `/about` or a case study (problem, approach, tools, result), as
long as the entries are rebuilt as real anchor links. Not a replacement for the main navbar.

Before it could ship here:

1. **Rank 3 — the items are not keyboard reachable.** Each entry is an `<li>` with `onClick` and no
   `tabIndex`, `role` or nested link, so Tab skips the list and Enter does nothing. Rebuild it as
   `<a href="#section">` (or `<button>` if it changes state) inside the `<li>`, with a visible
   `:focus-visible` style. Keep `aria-current="location"` on the active anchor.
2. **Rank 3 — proximity is a pointer-only enhancement.** Hover shift and tick growth should stay
   decorative. The active item must remain identifiable without hover (it already gets
   `aria-current`; add a non-colour cue such as weight or the marker).
3. **Rank 3 — no reduced-motion path.** The rAF loop runs on hover regardless of
   `prefers-reduced-motion`. Under reduce, apply the active state directly and skip the proximity
   loop (or set the target instantly with `smoothing = 0`).
4. **Colour and contrast.** Defaults (`#A855F7`, `#c4c4c4`, `#6c6c6c`) are dark-theme demo values.
   Map them to `--accent`, `--muted-foreground` and `--border`, and check both themes. The dimmed
   resting labels must still clear 4.5:1.
5. **Copy.** `items` defaults to documentation sections — demo copy. Use real `PROFILE.md` section
   names.
6. **Layout.** `.line-sidebar__item::before` widens the hit area by 48px each side, which can
   overlap neighbouring content. Keep the sidebar in its own column and confirm it does not cover
   links in the main column at 768px.
7. **`defaultActive`.** It is not clamped against `items.length`; pass `null` or a valid index.
8. **Cleanup.** The rAF is cancelled on unmount. Keep that; the loop only stops on its own when
   every item settles.
