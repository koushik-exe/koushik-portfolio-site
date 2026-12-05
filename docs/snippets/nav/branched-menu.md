# BranchedMenu

- **Category:** nav
- **Source:** React Bits — <https://reactbits.dev> (component: BranchedMenu)
- **Collection:** React Bits (reactbits.dev)
- **Stored:** 2026-12-05
- **Dependencies:** `@hugeicons/react`, `@hugeicons/core-free-icons` — **not installed** (replace with `lucide-react`)
- **Status:** reference only — stored, not rebuilt in `src/` yet.

A sidebar navigation where sections fold out into children. The children hang from a hand-drawn branch
tree: a trunk drops from the rail, each row gets a curved branch, and the active row's branch draws
itself in accent colour from the trunk to the label. A 2px marker slides down the left rail to the
open section, and the whole tree folds with a grid-row transition.

## Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| items | BranchedMenuItem[] | DEFAULT_ITEMS | Sections: label plus children (value, label, icon), or a leaf with a value. A section with children folds; a leaf selects. |
| defaultOpen | number | number[] | 0 | The section, or sections, open at first. -1 for none. |
| defaultActive | string | "" | Value selected at first. Empty picks the open section's first child. |
| onSelect | (value, item) => void | - | A child or a leaf was picked. |
| onToggle | (index, open) => void | - | A section folded or unfolded. |
| color | string | "#f5f5f5" | The ink. Lines and idle text are mixes of it. |
| accentColor | string | "#f5f5f5" | The active line, the active label and the marker. |
| lineColor | string | "#3f3f46" | The rail, trunk and branches. A solid colour, so joints never darken. |
| width | number | 240 | The widest the menu may be, in px. It shrinks to its content. |
| rowHeight | number | 36 | Height of a child row in px. |
| indent | number | 40 | Where child rows start, in px. Branches end just before it. |
| trunk | number | 14 | The trunk line's x position, in px. |
| radius | number | 10 | The curve of each branch, in px. |
| lineWidth | number | 1.5 | Stroke width of the lines. |
| fontSize | number | 14 | Child text size in px. Headers are 1px larger. |
| drawDuration | number | 400 | The accent line's travel, in ms. |
| foldDuration | number | 300 | A section's fold and unfold, in ms. |
| className | string | "" | Extra classes for the nav. |

## Source code

```jsx
'use client';

import { isValidElement, useLayoutEffect, useRef, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  CursorPointer01Icon,
  Download04Icon,
  Layers01Icon,
  Notification03Icon,
  PaintBoardIcon,
  Rocket01Icon,
  Settings02Icon,
  TextFontIcon
} from '@hugeicons/core-free-icons';
import './BranchedMenu.css';

const DEFAULT_ITEMS = [
  {
    label: 'Getting started',
    children: [
      { value: 'install', label: 'Installation', icon: Download04Icon },
      { value: 'quick', label: 'Quick start', icon: Rocket01Icon },
      { value: 'config', label: 'Configuration', icon: Settings02Icon },
      { value: 'theming', label: 'Theming', icon: PaintBoardIcon }
    ]
  },
  {
    label: 'Components',
    children: [
      { value: 'buttons', label: 'Buttons', icon: CursorPointer01Icon },
      { value: 'typography', label: 'Typography', icon: TextFontIcon },
      { value: 'overlays', label: 'Overlays', icon: Layers01Icon },
      { value: 'toasts', label: 'Toasts', icon: Notification03Icon }
    ]
  }
];
const PAD = 6;
const MARK = 16;

const renderIcon = icon => (isValidElement(icon) ? icon : <HugeiconsIcon icon={icon} size={16} strokeWidth={1.8} />);
const toSet = open => new Set(Array.isArray(open) ? open : open >= 0 ? [open] : []);

export default function BranchedMenu({
  items = DEFAULT_ITEMS,
  defaultOpen = 0,
  defaultActive = '',
  onSelect,
  onToggle,
  color = '#f5f5f5',
  accentColor = '#f5f5f5',
  lineColor = '#3f3f46',
  width = 240,
  rowHeight = 36,
  indent = 40,
  trunk = 14,
  radius = 10,
  lineWidth = 1.5,
  fontSize = 14,
  drawDuration = 400,
  foldDuration = 300,
  className = ''
}) {
  const [open, setOpen] = useState(() => toSet(defaultOpen));
  const [active, setActive] = useState(() => {
    if (defaultActive) return defaultActive;
    const first = items.find((it, i) => it.children && toSet(defaultOpen).has(i));
    return first?.children?.[0]?.value ?? '';
  });
  const navRef = useRef(null);
  const heads = useRef([]);
  const markerRef = useRef(null);
  const latest = useRef({});
  latest.current = { onSelect, onToggle };

  const activeSection = items.findIndex(it => it.children?.some(kid => kid.value === active));
  const markerShown = activeSection >= 0 && open.has(activeSection);
  useLayoutEffect(() => {
    const place = glide => {
      const m = markerRef.current;
      const el = heads.current[activeSection];
      if (!m) return;
      const on = markerShown && el;
      if (!glide) m.style.transition = 'none';
      if (on) m.style.top = `${el.offsetTop + (el.offsetHeight - MARK) / 2}px`;
      m.toggleAttribute('data-on', Boolean(on));
      if (!glide) {
        void m.offsetHeight;
        m.style.transition = '';
      }
    };
    place(true);
    let first = true;
    const ro = new ResizeObserver(() => {
      if (first) {
        first = false;
        return;
      }
      place(false);
    });
    if (navRef.current) ro.observe(navRef.current);
    return () => ro.disconnect();
  }, [activeSection, markerShown, items, fontSize, rowHeight]);

  const select = (value, item) => {
    setActive(value);
    latest.current.onSelect?.(value, item);
  };
  const toggle = i => {
    setOpen(prev => {
      const next = new Set(prev);
      const isOpen = !next.has(i);
      if (isOpen) next.add(i);
      else next.delete(i);
      latest.current.onToggle?.(i, isOpen);
      return next;
    });
  };

  const r = Math.min(radius, rowHeight / 2 - 2);
  const endX = indent - 8;
  const rowY = k => PAD + k * rowHeight + rowHeight / 2;
  const branch = k => `M ${trunk} ${rowY(k) - r} A ${r} ${r} 0 0 0 ${trunk + r} ${rowY(k)} H ${endX}`;
  const reach = k => `M ${trunk} 0 V ${rowY(k) - r} A ${r} ${r} 0 0 0 ${trunk + r} ${rowY(k)} H ${endX}`;
  const length = k => rowY(k) - r + (Math.PI * r) / 2 + (endX - trunk - r);

  return (
    <nav
      ref={navRef}
      className={`branched-menu${className ? ` ${className}` : ''}`}
      style={{
        '--bm-w': `${width}px`,
        '--bm-ink': color,
        '--bm-accent': accentColor,
        '--bm-line': lineColor,
        '--bm-font': `${fontSize}px`,
        '--bm-row': `${rowHeight}px`,
        '--bm-indent': `${indent}px`,
        '--bm-line-w': lineWidth,
        '--bm-draw': `${drawDuration}ms`,
        '--bm-fold': `${foldDuration}ms`
      }}
    >
      <span ref={markerRef} className="branched-menu__marker" aria-hidden="true" />
      {items.map((item, i) => {
        const kids = item.children;
        const isOpen = kids ? open.has(i) : false;
        const leafValue = item.value ?? item.label;
        const leafActive = !kids && leafValue === active;
        const bodyH = kids ? PAD * 2 + kids.length * rowHeight : 0;
        return (
          <div key={item.value ?? item.label} className="branched-menu__section" data-open={isOpen ? '' : undefined}>
            <button
              ref={el => {
                heads.current[i] = el;
              }}
              type="button"
              className="branched-menu__head"
              aria-expanded={kids ? isOpen : undefined}
              aria-current={leafActive ? 'true' : undefined}
              data-active={leafActive ? '' : undefined}
              onClick={() => (kids ? toggle(i) : select(leafValue, item))}
            >
              {item.label}
            </button>
            {kids ? (
              <div className="branched-menu__body">
                <div className="branched-menu__fold">
                  <div className="branched-menu__tree" style={{ height: bodyH }}>
                    <svg className="branched-menu__lines" width={indent} height={bodyH} aria-hidden="true">
                      <path className="branched-menu__base" d={`M ${trunk} 0 V ${rowY(kids.length - 1) - r}`} />
                      {kids.map((kid, k) => (
                        <path key={kid.value} className="branched-menu__base" d={branch(k)} />
                      ))}
                      {kids.map((kid, k) => (
                        <path
                          key={kid.value}
                          className="branched-menu__reach"
                          d={reach(k)}
                          style={{
                            strokeDasharray: length(k),
                            strokeDashoffset: kid.value === active ? 0 : length(k)
                          }}
                        />
                      ))}
                    </svg>
                    {kids.map(kid => (
                      <button
                        key={kid.value}
                        type="button"
                        className="branched-menu__item"
                        aria-current={kid.value === active ? 'true' : undefined}
                        data-active={kid.value === active ? '' : undefined}
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => select(kid.value, kid)}
                      >
                        {kid.icon ? (
                          <span className="branched-menu__icon" aria-hidden="true">
                            {renderIcon(kid.icon)}
                          </span>
                        ) : null}
                        <span className="branched-menu__label">{kid.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}

```

## Component CSS

```css
.branched-menu {
  --bm-w: 240px;
  --bm-ink: #f5f5f5;
  --bm-accent: #f5f5f5;
  --bm-line: #3f3f46;
  --bm-font: 14px;
  --bm-row: 36px;
  --bm-indent: 40px;
  --bm-line-w: 1.5;
  --bm-draw: 400ms;
  --bm-fold: 300ms;
  --bm-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --bm-muted: color-mix(in srgb, var(--bm-ink) 55%, transparent);

  position: relative;
  display: flex;
  flex-direction: column;
  width: fit-content;
  max-width: min(var(--bm-w), 100%);
  padding-left: 14px;
  color: var(--bm-ink);
  font-family: inherit;
  font-size: var(--bm-font);
  line-height: 1.2;
}

.branched-menu::before {
  content: '';
  position: absolute;
  top: 8px;
  bottom: 0;
  left: 0;
  width: 2px;
  border-radius: 1px;
  background: linear-gradient(to bottom, var(--bm-line) 0%, var(--bm-line) 55%, transparent 100%);
}

.branched-menu__marker {
  position: absolute;
  top: -1px;
  left: 0;
  z-index: 1;
  width: 2px;
  height: 16px;
  border-radius: 1px;
  background: var(--bm-accent);
  opacity: 0;
  transition:
    top 220ms var(--bm-ease-out),
    opacity 150ms ease;
}

.branched-menu__marker[data-on] {
  opacity: 1;
}

.branched-menu__section {
  display: flex;
  flex-direction: column;
}

.branched-menu__head {
  display: block;
  margin: 0;
  padding: 9px 0;
  border: 0;
  background: none;
  color: var(--bm-muted);
  font: inherit;
  font-size: calc(var(--bm-font) + 1px);
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 200ms ease;
}

.branched-menu__section[data-open] .branched-menu__head,
.branched-menu__head[data-active] {
  color: var(--bm-ink);
}

@media (hover: hover) and (pointer: fine) {
  .branched-menu__head:hover {
    color: var(--bm-ink);
  }
}

.branched-menu__body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--bm-fold) var(--bm-ease-out);
}

.branched-menu__section[data-open] .branched-menu__body {
  grid-template-rows: 1fr;
}

.branched-menu__fold {
  min-height: 0;
  overflow: hidden;
}

.branched-menu__tree {
  position: relative;
  padding: 6px 0;
  box-sizing: border-box;
}

.branched-menu__lines {
  position: absolute;
  top: 0;
  left: 0;
  overflow: visible;
  opacity: 0;
  pointer-events: none;
  transition: opacity 200ms ease;
}

.branched-menu__section[data-open] .branched-menu__lines {
  opacity: 1;
  transition: opacity 250ms ease 100ms;
}

.branched-menu__base,
.branched-menu__reach {
  fill: none;
  stroke-width: var(--bm-line-w);
  stroke-linecap: round;
  stroke-linejoin: round;
}

.branched-menu__base {
  stroke: var(--bm-line);
}

.branched-menu__reach {
  stroke: var(--bm-accent);
  transition: stroke-dashoffset var(--bm-draw) var(--bm-ease-out);
}

.branched-menu__item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: var(--bm-row);
  margin: 0;
  padding: 0 0 0 var(--bm-indent);
  border: 0;
  background: none;
  color: var(--bm-muted);
  font: inherit;
  text-align: left;
  cursor: pointer;
  outline: none;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
  transition: color 200ms ease;
}

@media (hover: hover) and (pointer: fine) {
  .branched-menu__item:hover {
    color: var(--bm-ink);
  }
}

.branched-menu__item[data-active] {
  color: var(--bm-accent);
  font-weight: 500;
}

.branched-menu__icon {
  display: inline-flex;
  flex: none;
}

.branched-menu__label {
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .branched-menu__marker {
    transition: opacity 150ms ease;
  }

  .branched-menu__body {
    transition: none;
  }

  .branched-menu__reach {
    transition: none;
  }
}

```

## Notes for this project

Dependencies: the built-in icons come from `@hugeicons/*`, which is **not installed**. The demo
passes icon *data objects*; a `lucide-react` component passed in the same slot would be handed to
`<HugeiconsIcon>` and break. Rebuild `renderIcon` to `isValidElement(icon) ? icon : <Icon />` with a
local shape map.

Good fits: the `/projects` filter rail, or a docs-style index on `/blog`. Six to ten rows maximum.

Before it could ship here:

1. **Rank 3 — a collapsed section is still in the accessibility tree.** The fold is a
   `grid-template-rows: 0fr` + `overflow: hidden` transition, so the children are only clipped
   visually. They keep `tabIndex={-1}` but there is no `hidden`, `inert`, `aria-hidden` or
   `visibility: hidden`, so a screen reader still reads every folded row. Add `inert` / `aria-hidden`
   on the closed body (or unmount it), and `aria-controls` + a labelled region on the head.
2. **Rank 3 — contrast.** `--bm-muted` is `color-mix(ink 55%, transparent)` on the page background,
   used for 14px labels and 15px headers. That fails 4.5:1 in both themes. `color`, `accentColor` and
   `lineColor` are three separate hex props with no theme awareness; map them to `--foreground`,
   `--primary` and `--border`, and raise the idle ink to at least `--muted-foreground`.
3. **Rank 3 — focus.** Every head and every open child is a `<button>`, which is correct, and the
   section head is a real disclosure (`aria-expanded`). There is no arrow-key movement between rows;
   a plain button list is acceptable, but if you rebuild it as a tree, add the tree keyboard model.
   Do not add `role="tree"` without it.
4. **Rank 3 — the active marker is duplicated state.** `active` is internal only; there is no
   `activeValue` prop, so a router-driven page cannot set it. `activeSection` is derived by scanning
   the items, which also means two sections holding the same value confuse it. Pass the active value
   in when rebuilding.
5. **Rank 3 — `defaultOpen` is an index, not a key.** Reordering or filtering `items` leaves the open
   set pointing at the wrong sections. Key it by `item.value ?? item.label`, the same key used for
   the React list.
6. **Rank 3 — the branch draw is decorative.** `stroke-dashoffset` on `.branched-menu__reach` marks
   the active row, but the same active state is already carried by `[data-active]` colour and
   `aria-current`. That is correct; just keep it out of the tab order and keep the reduced-motion
   block that removes the draw and the fold transitions.
7. **Rank 3 — `ResizeObserver` skip-first hack.** The first callback is discarded so the marker does
   not jump on mount. Replacing it with a layout effect that measures after fonts load is cleaner;
   `document.fonts.ready` is not consulted at all, so a late web font moves the rows and the marker
   stays where it was until the next resize.
8. **Rank 2 — `DEFAULT_ITEMS` is a docs sidebar** ("Getting started", "Components", "Installation",
   "Quick start", "Configuration", "Theming", "Buttons", "Overlays", "Toasts"). All demo copy. Every
   section and child must come from `PROFILE.md` or a real route list.
9. **Rank 1 — nothing private here.** The component only renders the strings you pass, so the risk is
   whatever a future editor types into an item. Pages must be real, published routes, not drafts.
10. **Layout.** `width` is a maximum and the menu shrinks to content, so long labels stretch it to the
    cap. `indent` must stay larger than `trunk + radius`; the branch path hard-codes `indent - 8` as
    its end. Test 375px: `max-width: min(var(--bm-w), 100%)` is on the root but a long label plus
    `white-space: nowrap` will still overflow the parent, not the menu.
