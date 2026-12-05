# ScrollReveal

- **Category:** motion
- **Source:** React Bits — <https://reactbits.dev> (component: ScrollReveal)
- **Collection:** React Bits (reactbits.dev)
- **Stored:** 2026-12-05
- **Dependencies:** `gsap` (installed), GSAP `ScrollTrigger`
- **Status:** reference only — stored, not rebuilt in `src/` yet.

Reveals a paragraph piece by piece as it scrolls: fade, rise, flip or scale, by word, character or
line, scrubbed to the scroll or played once on enter, with optional blur, a base tilt and an accent
colour while each piece lands.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| children | ReactNode | - | The text to reveal. Plain text is split into words, characters or lines; anything else is revealed as one piece. |
| scrollContainerRef | RefObject<HTMLElement> | window | Ref to the scrolling element. Leave it out to use the page. |
| highlightColor | string | '' | Accent each word lights up to while it is being revealed. Leave empty for no highlight. |
| mode | 'scrub' \| 'enter' | 'scrub' | `scrub` ties the reveal to scroll position; `enter` plays once when the text scrolls into view. |
| splitBy | 'words' \| 'chars' \| 'lines' | 'words' | What each step of the reveal is. `lines` groups the words of each rendered line and regroups on resize. |
| effect | 'fade' \| 'rise' \| 'flip' \| 'scale' | 'fade' | How each piece appears. |
| stagger | number | 0.05 | Spacing between pieces. In `enter` mode it is in seconds. |
| duration | number | 0.8 | Seconds each piece takes to appear in `enter` mode. |
| smoothing | number | 0 | Seconds the reveal takes to catch up with the scroll. 0 ties it directly. |
| enableBlur | boolean | true | Starts each piece out of focus and sharpens it. |
| blurStrength | number | 4 | How blurred pieces start, in px. |
| baseOpacity | number | 0.1 | Opacity of pieces before they are revealed, from 0 to 1. |
| baseRotation | number | 3 | Tilt of the whole block before it levels out, in degrees. |
| baseOffset | number | 0 | How far below its place each piece starts, in px. |
| rotationEnd | string | 'bottom bottom' | Scroll position where the block finishes levelling out in scrub mode. |
| wordAnimationEnd | string | 'bottom bottom' | Scroll position where every piece is fully revealed in scrub mode. |
| containerClassName | string | '' | Extra class names for the heading. |
| textClassName | string | '' | Extra class names for the text. |

## Source code

```jsx
'use client';

import { Children, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './ScrollReveal.css';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const SCRUB_SPAN = 0.5;
const RISE_MASK = 'inset(-1em -1em -0.15em -1em)';

const clampToScroll = position =>
  typeof position === 'string' && !position.startsWith('clamp(') ? `clamp(${position})` : position;

const clamp01 = value => Math.min(Math.max(value, 0), 1);
const smooth = value => value * value * (3 - 2 * value);
const easeOut = value => 1 - Math.pow(1 - value, 3);
const easeBack = (value, overshoot) => {
  const shifted = value - 1;
  return 1 + (overshoot + 1) * shifted * shifted * shifted + overshoot * shifted * shifted;
};
const glowAt = t => (t <= 0 || t >= 1 ? 0 : t < 0.35 ? smooth(t / 0.35) : 1 - smooth((t - 0.35) / 0.65));

const paintPiece = (piece, t, look) => {
  let reveal = t;
  let fadeIn = t;
  let motion = '';
  if (look.effect === 'rise') {
    reveal = easeOut(t);
    fadeIn = clamp01(reveal * 1.25);
    if (reveal < 1) {
      motion = look.masked
        ? `translateY(${((1 - reveal) * 100).toFixed(2)}%) translateY(${((1 - reveal) * 0.2).toFixed(3)}em)`
        : `translateY(${((1 - reveal) * 0.8).toFixed(3)}em)`;
    }
  } else if (look.effect === 'flip') {
    reveal = easeBack(t, 1.2);
    fadeIn = clamp01(t * 2);
    if (t < 1) motion = `perspective(6em) rotateX(${((1 - reveal) * 90).toFixed(2)}deg)`;
  } else if (look.effect === 'scale') {
    reveal = easeBack(t, 1.6);
    fadeIn = clamp01(t * 1.6);
    if (t < 1) motion = `scale(${(0.35 + 0.65 * reveal).toFixed(4)})`;
  }
  if (look.highlightColor) fadeIn = Math.max(fadeIn, clamp01(t / 0.35));
  const settle = clamp01(reveal);
  const lift = look.offset * (1 - settle);
  piece.style.opacity = t >= 1 ? '' : (look.baseOpacity + (1 - look.baseOpacity) * fadeIn).toFixed(3);
  piece.style.transform = [lift ? `translateY(${lift.toFixed(2)}px)` : '', motion].filter(Boolean).join(' ');
  piece.style.filter = look.blur && settle < 1 ? `blur(${(look.blur * (1 - settle)).toFixed(2)}px)` : '';
  if (look.highlightColor) {
    const glow = glowAt(t);
    piece.style.color =
      glow > 0.002 ? `color-mix(in srgb, ${look.highlightColor} ${(glow * 100).toFixed(1)}%, currentColor)` : '';
  }
};

const ScrollReveal = ({
  children,
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 3,
  blurStrength = 4,
  baseOffset = 0,
  stagger = 0.05,
  smoothing = 0,
  splitBy = 'words',
  effect = 'fade',
  mode = 'scrub',
  duration = 0.8,
  highlightColor = '',
  containerClassName = '',
  textClassName = '',
  rotationEnd = 'bottom bottom',
  wordAnimationEnd = 'bottom bottom'
}) => {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  const text = useMemo(() => {
    const parts = Children.toArray(children);
    return parts.every(part => typeof part === 'string' || typeof part === 'number') ? parts.join('') : null;
  }, [children]);

  const splitText = useMemo(() => {
    if (text === null) return null;
    return text.split(/(\s+)/).map((word, index) =>
      word.trim() === '' ? (
        word
      ) : (
        <span className="scroll-reveal-word" key={index}>
          {splitBy === 'chars' ? (
            Array.from(word).map((char, charIndex) => (
              <span className="scroll-reveal-piece" key={charIndex}>
                {char}
              </span>
            ))
          ) : (
            <span className="scroll-reveal-piece">{word}</span>
          )}
        </span>
      )
    );
  }, [text, splitBy]);

  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useIsomorphicLayoutEffect(() => {
    const el = containerRef.current;
    const textEl = textRef.current;
    if (!el || !textEl) return;
    if (scrollContainerRef && !scrollContainerRef.current) return;

    const scroller = scrollContainerRef?.current || window;
    const wrappers = Array.from(el.querySelectorAll('.scroll-reveal-word'));
    const pieces = wrappers.length ? Array.from(el.querySelectorAll('.scroll-reveal-piece')) : [textEl];
    const viewportHeight = () => (scroller instanceof HTMLElement ? scroller.clientHeight : window.innerHeight);
    const scrub = smoothing > 0 ? smoothing : true;
    const span = mode === 'enter' ? Math.max(0.05, duration) : SCRUB_SPAN;
    const gap = Math.max(0, stagger);
    const look = {
      effect,
      masked: effect === 'rise' && wrappers.length > 0,
      baseOpacity,
      blur: enableBlur ? blurStrength : 0,
      offset: baseOffset,
      highlightColor
    };
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const order = pieces.map((_, index) => index);
      const last = pieces.map(() => -1);
      const state = { p: 0 };
      let count = pieces.length;

      const measure = () => {
        if (splitBy !== 'lines' || !wrappers.length) return;
        let line = -1;
        let top = -Infinity;
        wrappers.forEach((wrapper, index) => {
          const next = wrapper.offsetTop;
          if (Math.abs(next - top) > 2) {
            line += 1;
            top = next;
          }
          order[index] = line;
        });
        count = line + 1;
      };

      const total = () => span + Math.max(0, count - 1) * gap;

      const render = () => {
        const at = state.p * total();
        pieces.forEach((piece, index) => {
          const t = clamp01((at - order[index] * gap) / span);
          if (t === last[index]) return;
          last[index] = t;
          paintPiece(piece, t, look);
        });
      };

      measure();
      pieces.forEach(piece => {
        piece.style.willChange =
          pieces.length > 80 ? '' : effect === 'fade' && !baseOffset ? 'opacity' : 'opacity, transform';
        piece.style.transformOrigin = effect === 'flip' ? '50% 100%' : '';
      });
      if (look.masked) {
        wrappers.forEach(wrapper => {
          wrapper.style.clipPath = RISE_MASK;
        });
      }
      render();

      if (mode === 'enter') {
        let played = false;
        const play = () => {
          if (played) return;
          played = true;
          gsap.to(state, { p: 1, duration: total(), ease: 'none', onUpdate: render });
          if (baseRotation) gsap.to(el, { rotate: 0, duration: Math.min(total(), 1.4), ease: 'power3.out' });
        };
        const startAt = () => {
          const view = viewportHeight();
          const top =
            el.getBoundingClientRect().top -
            (scroller instanceof HTMLElement
              ? scroller.getBoundingClientRect().top + scroller.clientTop - scroller.scrollTop
              : -window.scrollY);
          const raw = top - view + 0.2 * Math.min(el.offsetHeight, view);
          return Math.min(raw, ScrollTrigger.maxScroll(scroller) - 1);
        };
        if (baseRotation) gsap.set(el, { transformOrigin: '0% 50%', rotate: baseRotation });
        ScrollTrigger.create({
          trigger: el,
          scroller,
          start: startAt,
          onEnter: play,
          onLeave: play,
          onRefresh: self => {
            if (self.progress > 0) play();
          }
        });
      } else {
        if (baseRotation) {
          gsap.fromTo(
            el,
            { transformOrigin: '0% 50%', rotate: baseRotation },
            {
              ease: 'none',
              rotate: 0,
              scrollTrigger: {
                trigger: el,
                scroller,
                start: 'top bottom',
                end: clampToScroll(rotationEnd),
                scrub
              }
            }
          );
        }
        gsap.to(state, {
          p: 1,
          ease: 'none',
          onUpdate: render,
          scrollTrigger: {
            trigger: el,
            scroller,
            start: () => `top bottom-=${0.2 * Math.min(el.offsetHeight, viewportHeight())}`,
            end: clampToScroll(wordAnimationEnd),
            scrub
          }
        });
      }

      const resizeObserver =
        splitBy === 'lines' && typeof ResizeObserver !== 'undefined'
          ? new ResizeObserver(() => {
              measure();
              last.fill(-1);
              render();
            })
          : null;
      resizeObserver?.observe(textEl);

      return () => {
        resizeObserver?.disconnect();
        pieces.forEach(piece => {
          piece.style.opacity = '';
          piece.style.transform = '';
          piece.style.transformOrigin = '';
          piece.style.filter = '';
          piece.style.color = '';
          piece.style.willChange = '';
        });
        wrappers.forEach(wrapper => {
          wrapper.style.clipPath = '';
        });
      };
    });

    return () => mm.revert();
  }, [
    mounted,
    scrollContainerRef,
    text,
    splitBy,
    effect,
    mode,
    duration,
    highlightColor,
    enableBlur,
    baseOpacity,
    baseRotation,
    blurStrength,
    baseOffset,
    stagger,
    smoothing,
    rotationEnd,
    wordAnimationEnd
  ]);

  return (
    <h2 ref={containerRef} className={`scroll-reveal ${containerClassName}`} aria-label={text ?? undefined}>
      <span
        ref={textRef}
        className={`scroll-reveal-text ${textClassName}`}
        aria-hidden={text === null ? undefined : true}
      >
        {splitText ?? children}
      </span>
    </h2>
  );
};

export default ScrollReveal;
```

## Component CSS

```css
.scroll-reveal {
  margin: 20px 0;
}

.scroll-reveal-text {
  display: block;
  font-size: clamp(1.6rem, 4vw, 3rem);
  line-height: 1.5;
  font-weight: 600;
}

.scroll-reveal-word,
.scroll-reveal-piece {
  display: inline-block;
}
```

## Notes for this project

Dependencies: `gsap` is installed; `ScrollTrigger` ships with GSAP 3.15. No `@gsap/react`.

Good fits: the opening paragraph of `/about` or a project case-study summary, revealed once as it
enters (`mode="enter"`, `effect="rise"`). Not body copy that a visitor may land in the middle of.

Before it could ship here:

1. **Rank 3 — hard-coded `<h2>`.** Like ScrollFloat, the root is always an `h2`. For a paragraph
   summary that is wrong semantics, and for an `h3` section it breaks the outline. A rebuild needs an
   `as` prop (or render the wrapper at the call site) and a `p` default for prose.
2. **Rank 3 — body text is dimmed to 10% until scroll catches up.** `baseOpacity` defaults to `0.1`,
   and scrub mode paints each piece from 0.1 to 1 based on scroll position. Text near the top of the
   viewport can sit at 10% opacity, which fails contrast and read-through. Use `baseOpacity` 1 with
   `effect="rise"`/`"flip"`, or keep this for short display lines only, never a full paragraph.
3. **Content before scripts.** The real text is in the DOM; `.scroll-reveal-text` is `aria-hidden`
   and the root carries `aria-label={text}`. Under `reduce` the GSAP block never runs, so the text
   stays at full opacity — the correct final state. Keep both layers.
4. **`aria-label` on a heading.** An `h2` with `aria-label` replaces its text for assistive tech; if
   the heading structure matters, make sure the label matches the visible text exactly. For prose,
   prefer a normal `p` with no label.
5. **Motion safety.** Transforms, opacity, clip-path and filter only; no pinning, no scroll-jacking.
   `will-change` is skipped above 80 pieces. The clip-path mask on `rise` is cleaned up on revert.
6. **Lenis.** Add `lenis.on('scroll', ScrollTrigger.update)` before using scrub mode; without it the
   reveal trails the smooth scroller.
7. **Type defaults.** The CSS hard-codes `clamp(1.6rem, 4vw, 3rem)`, `600` and a demo margin. Take
   the real body/lead scale from `DESIGN.md` and drop the margin.
8. **Cleanup.** `mm.revert()` plus the inner cleanup reset every inline style, opacity, transform,
   filter, colour and clip-path. Keep that; otherwise a theme or route change leaves dimmed text.
9. **Copy.** `children` is the only content. Use real `PROFILE.md` prose; the usage example's quote is
   demo copy and must not ship.
