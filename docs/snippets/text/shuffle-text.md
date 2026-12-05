# Shuffle

- **Category:** text
- **Source:** React Bits — <https://reactbits.dev> (component: Shuffle)
- **Collection:** React Bits (reactbits.dev)
- **Stored:** 2026-12-05
- **Dependencies:** `gsap` (installed), `@gsap/react` (**not installed**), GSAP `SplitText` plugin
- **Status:** reference only — needs a dependency decision before a rebuild.

Shuffles each letter through random glyphs and settles it back: a sliding reel, a 3D flip or a blur
spin. Supports scroll trigger, hover replay, a local hover radius, colour shifts and looping.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| text | string | "" | The text content to shuffle. |
| className | string | "" | Optional CSS class for the wrapper. |
| style | object | {} | Inline styles applied to the wrapper. |
| effect | "slide" \| "flip" \| "blur" | "slide" | How each letter cycles. |
| shuffleDirection | "left" \| "right" \| "up" \| "down" | "right" | Direction letters travel. Flip turns around the matching axis. |
| duration | number | 0.35 | Duration of each letter's shuffle, in seconds. |
| maxDelay | number | 0 | Longest random delay before a letter starts, in seconds. |
| ease | string \| Function | "power3.out" | GSAP ease for the motion and colour shift. |
| threshold | number | 0.1 | Portion of the element that must enter view before starting. |
| rootMargin | string | "-100px" | ScrollTrigger start offset. |
| tag | h1–h6 \| p \| span | "p" | HTML tag for the text container. |
| textAlign | CSS text-align | "center" | Text alignment. |
| onShuffleComplete | () => void | undefined | Called after a full run completes. |
| shuffleTimes | number | 1 | How many interim glyphs each letter passes through. |
| animationMode | "evenodd" \| "sequence" \| "center" \| "random" | "evenodd" | Order the letters start in. |
| loop | boolean | false | Repeats the shuffle indefinitely. |
| loopDelay | number | 0 | Delay between loop repeats, in seconds. |
| stagger | number | 0.03 | Delay between letters starting. |
| scrambleCharset | string | "" | Characters for interim scrambles; empty keeps original copies. |
| motionBlur | boolean | false | Smears the sliding reel along its direction while it moves. |
| color | string | undefined | Text color. |
| accentColor | string | undefined | Color of interim glyphs while letters are in flight. |
| colorFrom | string | undefined | Color each letter starts in. |
| colorTo | string | undefined | Color each letter fades to as it lands. |
| triggerOnce | boolean | true | Auto-run only on first scroll into view. |
| respectReducedMotion | boolean | true | Shows the text right away without shuffling under reduced motion. |
| triggerOnHover | boolean | true | Allow re-playing on hover after it completes. |
| hoverRadius | number | 0 | With hover replay, only letters within this distance reshuffle. 0 replays the whole text. |

## Source code

```jsx
'use client';

import React, { useRef, useEffect, useState, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText as GSAPSplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import './Shuffle.css';

gsap.registerPlugin(ScrollTrigger, GSAPSplitText, useGSAP);

const SVG_NS = 'http://www.w3.org/2000/svg';
const BLUR_STEPS = 12;

const Shuffle = ({
  text,
  className = '',
  style = {},
  shuffleDirection = 'right',
  duration = 0.35,
  maxDelay = 0,
  ease = 'power3.out',
  threshold = 0.1,
  rootMargin = '-100px',
  tag = 'p',
  textAlign = 'center',
  onShuffleComplete,
  shuffleTimes = 1,
  animationMode = 'evenodd',
  loop = false,
  loopDelay = 0,
  stagger = 0.03,
  scrambleCharset = '',
  colorFrom,
  colorTo,
  triggerOnce = true,
  respectReducedMotion = true,
  triggerOnHover = true,
  effect = 'slide',
  hoverRadius = 0,
  motionBlur = false,
  color,
  accentColor
}) => {
  const ref = useRef(null);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [ready, setReady] = useState(false);

  const splitRef = useRef(null);
  const tlRef = useRef(null);
  const playingRef = useRef(false);
  const onCompleteRef = useRef(onShuffleComplete);

  useEffect(() => {
    onCompleteRef.current = onShuffleComplete;
  }, [onShuffleComplete]);

  useEffect(() => {
    if ('fonts' in document) {
      if (document.fonts.status === 'loaded') setFontsLoaded(true);
      else document.fonts.ready.then(() => setFontsLoaded(true));
    } else setFontsLoaded(true);
  }, []);

  const scrollTriggerStart = useMemo(() => {
    const startPct = (1 - threshold) * 100;
    const mm = /^(-?\d+(?:\.\d+)?)(px|em|rem|%)?$/.exec(rootMargin || '');
    const mv = mm ? parseFloat(mm[1]) : 0;
    const mu = mm ? mm[2] || 'px' : 'px';
    const sign = mv === 0 ? '' : mv < 0 ? `-=${Math.abs(mv)}${mu}` : `+=${mv}${mu}`;
    return `top ${startPct}%${sign}`;
  }, [threshold, rootMargin]);

  useGSAP(
    () => {
      if (!ref.current || !text || !fontsLoaded) return;
      if (respectReducedMotion && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setReady(true);
        onCompleteRef.current?.();
        return;
      }

      const el = ref.current;
      const mode = effect === 'flip' || effect === 'blur' ? effect : 'slide';
      const isVertical = shuffleDirection === 'up' || shuffleDirection === 'down';
      const axis = isVertical ? 'y' : 'x';
      const forward = shuffleDirection === 'right' || shuffleDirection === 'down';
      const rolls = Math.max(1, Math.floor(shuffleTimes));
      const blurred = mode === 'blur' || (mode === 'slide' && motionBlur);
      const local = triggerOnHover && hoverRadius > 0;
      const uid = Math.random().toString(36).slice(2, 9);
      const running = new Set();
      const pointer = { x: 0, y: 0, lastX: 0, lastY: 0, seen: false };
      let cells = [];
      let baseColor = '';
      let svg = null;
      let blurMax = 0;
      let moveFrame = 0;
      let unhover = null;

      const pick = fallback =>
        scrambleCharset ? scrambleCharset.charAt(Math.floor(Math.random() * scrambleCharset.length)) : fallback;

      const ensureFilters = unit => {
        if (svg || !blurred) return;
        blurMax = Math.max(2, unit * (mode === 'blur' ? 0.26 : 0.24));
        svg = document.createElementNS(SVG_NS, 'svg');
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('width', '0');
        svg.setAttribute('height', '0');
        Object.assign(svg.style, { position: 'absolute', width: '0', height: '0', overflow: 'hidden' });
        for (let k = 1; k <= BLUR_STEPS; k++) {
          const filter = document.createElementNS(SVG_NS, 'filter');
          filter.setAttribute('id', `shuffle-${uid}-${k}`);
          filter.setAttribute('x', isVertical ? '-10%' : '-100%');
          filter.setAttribute('y', isVertical ? '-100%' : '-10%');
          filter.setAttribute('width', isVertical ? '120%' : '300%');
          filter.setAttribute('height', isVertical ? '300%' : '120%');
          filter.setAttribute('color-interpolation-filters', 'sRGB');
          const blur = document.createElementNS(SVG_NS, 'feGaussianBlur');
          const amount = (blurMax * Math.pow(k / BLUR_STEPS, 1.5)).toFixed(2);
          blur.setAttribute('stdDeviation', isVertical ? `0 ${amount}` : `${amount} 0`);
          filter.appendChild(blur);
          svg.appendChild(filter);
        }
        document.body.appendChild(svg);
      };

      const setBlur = (cell, amount) => {
        if (!svg) return;
        const level = Math.round(BLUR_STEPS * Math.pow(Math.min(1, Math.max(0, amount) / blurMax), 1 / 1.5));
        if (level === cell.blurLevel) return;
        cell.blurLevel = level;
        const node = mode === 'slide' ? cell.inner : cell.orig;
        node.style.filter = level ? `url(#shuffle-${uid}-${level})` : '';
      };

      const trackSpeed = (cell, value) => {
        const now = gsap.ticker.time;
        const dt = now - cell.lastTime;
        if (dt > 0) cell.speed = cell.speed * 0.35 + (Math.abs(value - cell.lastValue) / dt) * 0.65;
        cell.lastValue = value;
        cell.lastTime = now;
        return cell.speed;
      };

      const teardown = () => {
        if (tlRef.current) {
          tlRef.current.kill();
          tlRef.current = null;
        }
        running.forEach(tl => tl.kill());
        running.clear();
        cells.forEach(cell => {
          if (cell.wrap.parentNode) cell.wrap.parentNode.replaceChild(cell.orig, cell.wrap);
        });
        cells = [];
        try {
          splitRef.current?.revert();
        } catch {}
        splitRef.current = null;
        playingRef.current = false;
      };

      const build = () => {
        teardown();

        splitRef.current = new GSAPSplitText(el, {
          type: 'chars',
          charsClass: 'shuffle-char',
          wordsClass: 'shuffle-word',
          linesClass: 'shuffle-line',
          smartWrap: true,
          reduceWhiteSpace: false
        });

        const chars = splitRef.current.chars || [];
        const strip = mode === 'slide';
        const metricsContext = strip && isVertical ? document.createElement('canvas').getContext('2d') : null;
        baseColor = window.getComputedStyle(el).color;

        const measureVerticalCell = (node, lineBoxHeight) => {
          const computed = window.getComputedStyle(node);
          let fontHeight = 0;

          if (metricsContext) {
            metricsContext.font = [
              computed.fontStyle,
              computed.fontVariant,
              computed.fontWeight,
              computed.fontSize,
              computed.fontFamily
            ].join(' ');

            const sample = `${node.textContent || 'M'}${scrambleCharset}`;
            const metrics = metricsContext.measureText(sample);
            const ascent = metrics.fontBoundingBoxAscent;
            const descent = metrics.fontBoundingBoxDescent;
            if (Number.isFinite(ascent) && Number.isFinite(descent)) fontHeight = ascent + descent;
          }

          if (!fontHeight) {
            const probe = node.cloneNode(true);
            probe.textContent = `${node.textContent || 'M'}${scrambleCharset}`;
            Object.assign(probe.style, {
              position: 'absolute',
              visibility: 'hidden',
              pointerEvents: 'none',
              width: 'auto',
              height: 'auto',
              whiteSpace: 'nowrap',
              lineHeight: 'normal',
              fontFamily: computed.fontFamily,
              fontSize: computed.fontSize,
              fontStyle: computed.fontStyle,
              fontVariant: computed.fontVariant,
              fontWeight: computed.fontWeight,
              fontStretch: computed.fontStretch
            });
            document.body.appendChild(probe);
            fontHeight = probe.getBoundingClientRect().height;
            probe.remove();
          }

          const overflow = Math.max(0, Math.ceil(fontHeight - lineBoxHeight));
          const padTop = Math.floor(overflow / 2);
          return { cellHeight: lineBoxHeight + overflow, padTop, padBottom: overflow - padTop };
        };

        chars.forEach(ch => {
          const parent = ch.parentElement;
          if (!parent) return;

          const w = ch.getBoundingClientRect().width;
          const h = ch.getBoundingClientRect().height;
          if (!w) return;

          const { cellHeight, padTop, padBottom } = metricsContext
            ? measureVerticalCell(ch, h)
            : { cellHeight: h, padTop: 0, padBottom: 0 };
          const tall = strip && isVertical;

          const wrap = document.createElement('span');
          Object.assign(wrap.style, {
            display: 'inline-block',
            overflow: strip ? 'hidden' : 'visible',
            width: w + 'px',
            height: tall ? cellHeight + 'px' : 'auto',
            marginTop: tall ? -padTop + 'px' : '0',
            marginBottom: tall ? -padBottom + 'px' : '0',
            verticalAlign: 'bottom',
            perspective: mode === 'flip' ? Math.round(h * 3.2) + 'px' : ''
          });

          const inner = document.createElement('span');
          Object.assign(inner.style, {
            display: 'inline-block',
            whiteSpace: isVertical ? 'normal' : 'nowrap',
            willChange: mode === 'slide' ? 'transform' : 'transform, opacity'
          });

          parent.insertBefore(wrap, ch);
          wrap.appendChild(inner);

          Object.assign(ch.style, {
            display: tall ? 'flex' : 'inline-block',
            alignItems: tall ? 'center' : '',
            justifyContent: tall ? 'center' : '',
            height: tall ? cellHeight + 'px' : '',
            lineHeight: tall ? h + 'px' : '',
            width: w + 'px',
            textAlign: 'center'
          });
          inner.appendChild(ch);

          if (colorFrom) wrap.style.color = colorFrom;
          cells.push({
            wrap,
            inner,
            orig: ch,
            text: ch.textContent || '',
            w,
            h,
            size: isVertical ? cellHeight : w,
            mids: [],
            seq: [],
            shown: -1,
            from: 0,
            to: 0,
            speed: 0,
            lastValue: 0,
            lastTime: 0,
            blurLevel: 0,
            busy: false,
            near: false,
            travel: 0
          });
        });

        if (cells.length) ensureFilters(isVertical ? cells[0].size : cells[0].h);
      };

      const fillStrip = (cell, count) => {
        const head = cell.orig.cloneNode(true);
        const mids = [];
        for (let k = 0; k < count; k++) {
          const node = cell.orig.cloneNode(true);
          node.textContent = pick(cell.text);
          if (accentColor) node.style.color = accentColor;
          mids.push(node);
        }
        cell.mids = mids;
        cell.inner.replaceChildren(...(forward ? [cell.orig, ...mids, head] : [head, ...mids, cell.orig]));
        const span = (count + 1) * cell.size;
        cell.from = forward ? -span : 0;
        cell.to = forward ? 0 : -span;
        gsap.set(cell.inner, { x: 0, y: 0, [axis]: cell.from, force3D: true });
      };

      const fillSequence = (cell, count) => {
        cell.seq = [cell.text];
        for (let k = 0; k < count; k++) cell.seq.push(pick(cell.text));
        cell.seq.push(cell.text);
        cell.shown = -1;
      };

      const reroll = cell => {
        if (mode === 'slide') cell.mids.forEach(node => (node.textContent = pick(cell.text)));
        else for (let k = 1; k < cell.seq.length - 1; k++) cell.seq[k] = pick(cell.text);
      };

      const showGlyph = (cell, index) => {
        if (cell.shown === index) return;
        cell.shown = index;
        cell.orig.textContent = cell.seq[index];
        cell.orig.style.color = accentColor && index > 0 && index < cell.seq.length - 1 ? accentColor : '';
      };

      const renderFlip = (cell, t) => {
        const last = cell.seq.length - 1;
        const nearest = Math.round(t);
        showGlyph(cell, Math.max(0, Math.min(last, nearest)));
        const angle = (t - nearest) * 180;
        const facing = Math.abs(Math.cos((angle * Math.PI) / 180));
        const turn = isVertical ? (forward ? -angle : angle) : forward ? angle : -angle;
        gsap.set(cell.inner, {
          [isVertical ? 'rotationX' : 'rotationY']: turn,
          z: Math.sin(Math.PI * Math.min(1, Math.max(0, t / last))) * cell.h * 0.22,
          opacity: 0.22 + 0.78 * Math.pow(facing, 1.5)
        });
      };

      const renderBlur = (cell, t) => {
        const last = cell.seq.length - 1;
        const nearest = Math.round(t);
        const phase = Math.max(-0.5, Math.min(0.5, t - nearest));
        showGlyph(cell, Math.max(0, Math.min(last, nearest)));
        const speed = trackSpeed(cell, t);
        gsap.set(cell.inner, {
          [axis]: (forward ? 1 : -1) * phase * cell.size * 0.42,
          opacity: 0.5 + 0.5 * Math.pow(Math.cos(phase * Math.PI), 0.7)
        });
        setBlur(cell, speed * cell.size * 0.012);
      };

      const animateCell = (cell, count, dur) => {
        const tl = gsap.timeline();
        if (mode === 'slide') {
          fillStrip(cell, count);
          tl.fromTo(
            cell.inner,
            { [axis]: cell.from },
            {
              [axis]: cell.to,
              duration: dur,
              ease,
              force3D: true,
              immediateRender: false,
              onStart: () => {
                cell.speed = 0;
                cell.lastValue = cell.from;
                cell.lastTime = gsap.ticker.time;
              },
              onUpdate: blurred
                ? () => setBlur(cell, trackSpeed(cell, Number(gsap.getProperty(cell.inner, axis))) * 0.0065)
                : undefined,
              onComplete: () => setBlur(cell, 0)
            },
            0
          );
        } else {
          fillSequence(cell, count);
          const proxy = { t: 0 };
          const render = mode === 'flip' ? renderFlip : renderBlur;
          tl.fromTo(
            proxy,
            { t: 0 },
            {
              t: count + 1,
              duration: dur,
              ease,
              immediateRender: false,
              onStart: () => {
                cell.speed = 0;
                cell.lastValue = 0;
                cell.lastTime = gsap.ticker.time;
              },
              onUpdate: () => render(cell, proxy.t),
              onComplete: () => setBlur(cell, 0)
            },
            0
          );
        }
        if (colorFrom || colorTo) {
          tl.fromTo(
            cell.wrap,
            { color: colorFrom || baseColor },
            { color: colorTo || baseColor, duration: dur, ease, immediateRender: false },
            0
          );
        }
        return tl;
      };

      const settle = cell => {
        if (mode === 'slide') {
          cell.inner.replaceChildren(cell.orig);
          cell.mids = [];
        } else {
          cell.orig.textContent = cell.text;
          cell.orig.style.color = '';
          cell.shown = -1;
        }
        gsap.set(cell.inner, { clearProps: 'transform,opacity' });
        setBlur(cell, 0);
        cell.wrap.style.color = colorTo || '';
      };

      const startOffsets = () => {
        if (animationMode === 'evenodd') {
          const oddCount = Math.floor(cells.length / 2);
          const evenStart = oddCount ? (duration + Math.max(0, oddCount - 1) * stagger) * 0.7 : 0;
          return cells.map((_, i) => (i % 2 === 1 ? Math.floor(i / 2) * stagger : evenStart + (i / 2) * stagger));
        }
        if (animationMode === 'center') {
          const spread = gsap.utils.distribute({ each: stagger, from: 'center' });
          return cells.map((cell, i) => spread(i, cell, cells));
        }
        if (animationMode === 'sequence') return cells.map((_, i) => i * stagger);
        return cells.map(() => Math.random() * maxDelay);
      };

      const play = () => {
        if (!cells.length) return;
        playingRef.current = true;
        const offsets = startOffsets();

        const tl = gsap.timeline({
          repeat: loop ? -1 : 0,
          repeatDelay: loop ? loopDelay : 0,
          onRepeat: () => {
            cells.forEach(reroll);
            onCompleteRef.current?.();
          },
          onComplete: () => {
            playingRef.current = false;
            if (loop) return;
            cells.forEach(settle);
            onCompleteRef.current?.();
            armHover();
          }
        });

        cells.forEach((cell, i) => tl.add(animateCell(cell, rolls, duration), offsets[i]));
        tlRef.current = tl;
      };

      const shuffleNear = (cell, strength) => {
        cell.busy = true;
        const tl = animateCell(
          cell,
          Math.max(1, Math.round(rolls * (0.35 + 0.65 * strength))),
          duration * (0.5 + 0.5 * strength)
        );
        tl.delay((1 - strength) * 0.08);
        tl.eventCallback('onComplete', () => {
          running.delete(tl);
          cell.busy = false;
          settle(cell);
        });
        running.add(tl);
      };

      const scan = () => {
        moveFrame = 0;
        if (playingRef.current || !cells.length) return;
        const moved = pointer.seen ? Math.hypot(pointer.x - pointer.lastX, pointer.y - pointer.lastY) : 0;
        pointer.lastX = pointer.x;
        pointer.lastY = pointer.y;
        pointer.seen = true;
        const box = el.getBoundingClientRect();
        const outside =
          pointer.x < box.left - hoverRadius ||
          pointer.x > box.right + hoverRadius ||
          pointer.y < box.top - hoverRadius ||
          pointer.y > box.bottom + hoverRadius;

        cells.forEach(cell => {
          let distance = Infinity;
          if (!outside) {
            const rect = cell.wrap.getBoundingClientRect();
            distance = Math.hypot(pointer.x - (rect.left + rect.width / 2), pointer.y - (rect.top + rect.height / 2));
          }
          if (distance >= hoverRadius) {
            cell.near = false;
            cell.travel = 0;
            return;
          }
          const reach = 1 - distance / hoverRadius;
          const strength = reach * reach * (3 - 2 * reach);
          const entered = !cell.near;
          cell.near = true;
          cell.travel += moved * (0.35 + strength);
          if (cell.busy || (!entered && cell.travel < cell.w * 1.4)) return;
          cell.travel = 0;
          shuffleNear(cell, strength);
        });
      };

      const handlePointerMove = event => {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        if (!moveFrame) moveFrame = requestAnimationFrame(scan);
      };

      const removeHover = () => {
        unhover?.();
        unhover = null;
      };

      const armHover = () => {
        if (!triggerOnHover) return;
        removeHover();
        if (local) {
          window.addEventListener('pointermove', handlePointerMove, { passive: true });
          unhover = () => {
            window.removeEventListener('pointermove', handlePointerMove);
            cancelAnimationFrame(moveFrame);
            moveFrame = 0;
          };
          return;
        }
        const handleEnter = () => {
          if (playingRef.current) return;
          build();
          play();
        };
        el.addEventListener('mouseenter', handleEnter);
        unhover = () => el.removeEventListener('mouseenter', handleEnter);
      };

      const create = () => {
        build();
        play();
        armHover();
        setReady(true);
      };

      const st = ScrollTrigger.create({
        trigger: el,
        start: scrollTriggerStart,
        once: triggerOnce,
        onEnter: create
      });

      return () => {
        st.kill();
        removeHover();
        teardown();
        svg?.remove();
        svg = null;
        setReady(false);
      };
    },
    {
      dependencies: [
        text,
        duration,
        maxDelay,
        ease,
        scrollTriggerStart,
        fontsLoaded,
        shuffleDirection,
        shuffleTimes,
        animationMode,
        loop,
        loopDelay,
        stagger,
        scrambleCharset,
        colorFrom,
        colorTo,
        triggerOnce,
        respectReducedMotion,
        triggerOnHover,
        effect,
        hoverRadius,
        motionBlur,
        color,
        accentColor
      ],
      scope: ref
    }
  );

  const commonStyle = useMemo(() => ({ textAlign, ...(color ? { color } : {}), ...style }), [textAlign, color, style]);

  const classes = useMemo(() => `shuffle-parent ${ready ? 'is-ready' : ''} ${className}`, [ready, className]);

  const Tag = tag || 'p';
  return React.createElement(Tag, { ref, className: classes, style: commonStyle }, text);
};

export default Shuffle;

```

## Component CSS

```css
.shuffle-parent {
  display: inline-block;
  white-space: normal;
  word-wrap: break-word;
  will-change: transform;
  line-height: 1;
  font-size: 4rem;
  font-family: 'Press Start 2P', sans-serif;
  text-transform: uppercase;
  visibility: hidden;
}

.shuffle-parent.is-ready {
  visibility: visible;
}

.shuffle-char-wrapper {
  display: inline-block;
  overflow: hidden;
  vertical-align: baseline;
  position: relative;
}

.shuffle-char-wrapper > span {
  display: inline-flex;
  will-change: transform;
}

.shuffle-char {
  line-height: 1;
  display: inline-block;
  text-align: center;
}
```

## Notes for this project

Dependencies: `gsap` is installed and `SplitText` is part of GSAP 3.13+. `@gsap/react` is **not
installed**; ask before adding it, or rebuild with `useLayoutEffect` + `gsap.context`.

Good fits: a short label or a project name on hover, or a section heading that should feel
"computed". Avoid it for long copy and for anything a recruiter must read on first paint.

Before it could ship here:

1. **Rank 3 — CSS hides the text until hydrated.** `.shuffle-parent { visibility: hidden }` and only
   `.is-ready` reveals it. The text is real DOM content, so crawlers see it, but a no-JS visitor
   sees a blank block. A rebuild must default to visible and hide only when JS is confirmed.
2. **Reduced motion.** `respectReducedMotion` returns early and sets `ready`, so the final text
   shows. Good; keep it and also skip the hover replay under `reduce`.
3. **Font.** The CSS hard-codes `'Press Start 2P'` at `4rem` and uppercase. Neither belongs in this
   project. Take the heading scale from `DESIGN.md` and remove `text-transform` so names and tools
   keep their real casing.
4. **ScrollTrigger + Lenis.** Needs the Lenis → ScrollTrigger bridge noted in `DESIGN.md`; without
   it, `top 90%` triggers early/late while the smooth scroller moves.
5. **Accessibility.** `SplitText` splits into spans without an `aria` option here. Screen readers may
   read the text character by character. A rebuild should keep the full string in an `aria-label`
   or a hidden text node and mark the split layer `aria-hidden`.
6. **DOM cost.** It creates a wrapper and inner span per character, plus cloned glyphs, plus an SVG
   filter set. Fine for a word or two, not for a paragraph.
7. **Colour.** `accentColor`, `colorFrom` and `colorTo` are for the in-flight glyphs. Pass tokens and
   verify both themes; the settled text must return to full contrast.
