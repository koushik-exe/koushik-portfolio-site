# ScrollFloat

- **Category:** motion
- **Source:** React Bits — <https://reactbits.dev> (component: ScrollFloat)
- **Collection:** React Bits (reactbits.dev)
- **Stored:** 2026-12-05
- **Dependencies:** `gsap` (installed), GSAP `ScrollTrigger`
- **Status:** reference only — stored, not rebuilt in `src/` yet.

Scroll-linked heading: letters or words float, flip, scatter, blur or wave into place as the section
scrolls, with a fixed stagger order, an optional start colour and a smoothing value.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| children | ReactNode | - | The text to animate. Plain text is split into letters or words; anything else moves in as one piece. |
| scrollContainerRef | RefObject<HTMLElement> | window | Ref to the scrolling element. Leave it out to use the page. |
| effect | 'float' \| 'flip' \| 'scatter' \| 'blur' \| 'wave' | 'float' | How the pieces arrive. |
| splitBy | 'chars' \| 'words' | 'chars' | Animate each letter or each word as one piece. |
| direction | 'up' \| 'down' | 'up' | Whether pieces come in from below or from above. |
| order | 'start' \| 'end' \| 'center' \| 'edges' \| 'random' | 'start' | Which pieces go first. The order is fixed, so random looks the same on every visit. |
| fromColor | string | 'currentColor' | Colour the pieces start in before settling into the text colour. |
| animationDuration | number | 1 | Length of each piece's move compared to the stagger. |
| ease | string | 'back.inOut(2)' | Any GSAP ease. |
| stagger | number | 0.03 | Delay between pieces. |
| distance | number | 120 | How far pieces travel, as a percentage of their height. |
| stretch | number | 2.3 | How tall pieces are stretched while they rise in the float and wave effects. |
| smoothing | number | 0 | Seconds the pieces take to catch up with the scroll. 0 ties them to it directly. |
| scrollStart | string | 'center bottom+=50%' | ScrollTrigger start position. |
| scrollEnd | string | 'bottom bottom-=40%' | ScrollTrigger end position. |
| containerClassName | string | '' | Extra class names for the heading. |
| textClassName | string | '' | Extra class names for the text. |

## Source code

```jsx
'use client';

import { Children, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './ScrollFloat.css';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const clampToScroll = position =>
  typeof position === 'string' && !position.startsWith('clamp(') ? `clamp(${position})` : position;

const clamp01 = value => Math.min(Math.max(value, 0), 1);

const smoothstep = (from, to, value) => {
  const k = clamp01((value - from) / (to - from));
  return k * k * (3 - 2 * k);
};

const random = (index, salt) => {
  const value = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
};

const getDelays = (count, order, stagger) => {
  const middle = (count - 1) / 2;
  const ranks = Array.from({ length: count }, (_, index) => {
    if (order === 'end') return count - 1 - index;
    if (order === 'center') return Math.abs(index - middle);
    if (order === 'edges') return middle - Math.abs(index - middle);
    return index;
  });
  if (order === 'random') {
    const shuffled = ranks.map((_, index) => index).sort((a, b) => random(a, 9) - random(b, 9));
    shuffled.forEach((target, rank) => {
      ranks[target] = rank;
    });
  }
  const first = Math.min(...ranks);
  return ranks.map(rank => (rank - first) * Math.max(0, stagger));
};

const ScrollFloat = ({
  children,
  scrollContainerRef,
  containerClassName = '',
  textClassName = '',
  effect = 'float',
  splitBy = 'chars',
  direction = 'up',
  order = 'start',
  fromColor = 'currentColor',
  animationDuration = 1,
  ease = 'back.inOut(2)',
  scrollStart = 'center bottom+=50%',
  scrollEnd = 'bottom bottom-=40%',
  stagger = 0.03,
  distance = 120,
  stretch = 2.3,
  smoothing = 0
}) => {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  const text = useMemo(() => {
    const parts = Children.toArray(children);
    return parts.every(part => typeof part === 'string' || typeof part === 'number') ? parts.join('') : null;
  }, [children]);

  const shiftColor = fromColor && fromColor !== 'currentColor' ? fromColor : null;
  const shiftStyle = useMemo(
    () =>
      shiftColor
        ? { color: `color-mix(in oklab, ${shiftColor} calc(var(--scroll-float-mix, 0) * 100%), currentColor)` }
        : undefined,
    [shiftColor]
  );

  const splitText = useMemo(() => {
    if (text === null) return null;
    return text.split(/(\s+)/).map((word, wordIndex) =>
      word.trim() === '' ? (
        word
      ) : (
        <span className="scroll-float-word" key={wordIndex}>
          {Array.from(word).map((char, charIndex) => (
            <span className="scroll-float-char" key={charIndex} style={shiftStyle}>
              {char}
            </span>
          ))}
        </span>
      )
    );
  }, [text, shiftStyle]);

  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useIsomorphicLayoutEffect(() => {
    const el = containerRef.current;
    const textEl = textRef.current;
    if (!el || !textEl) return;
    if (scrollContainerRef && !scrollContainerRef.current) return;

    const scroller = scrollContainerRef?.current || window;
    const pieces = el.querySelectorAll(splitBy === 'words' ? '.scroll-float-word' : '.scroll-float-char');
    const targets = pieces.length ? Array.from(pieces) : [textEl];
    const indexOf = new Map(targets.map((target, index) => [target, index]));
    const at = fn => (_, target) => fn(indexOf.get(target) ?? 0);
    const middle = (targets.length - 1) / 2;
    const edge = index => (middle > 0 ? (index - middle) / middle : 0);
    const delays = getDelays(targets.length, order, stagger);
    const sign = direction === 'down' ? -1 : 1;
    const reach = Math.max(0, Number(distance) || 0) / 120;
    const squeeze = stretch > 0 ? stretch ** -0.43 : 1;
    const baseEase = gsap.parseEase(ease) || (p => p);
    const timing = p => clamp01(baseEase(p));
    const size = () => parseFloat(getComputedStyle(textEl).fontSize) || 16;
    const swell = p => {
      const t = timing(p);
      return 1 - Math.cos(t * Math.PI * 2.5) * Math.pow(1 - t, 2.6);
    };
    const sway = p => {
      const t = timing(p);
      return Math.sin(t * Math.PI * 2.5) * Math.pow(1 - t, 2.6);
    };
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          scroller,
          start: scrollStart,
          end: clampToScroll(scrollEnd),
          scrub: smoothing > 0 ? smoothing : true,
          invalidateOnRefresh: true
        }
      });
      const add = (fromVars, toVars) => {
        gsap.set(targets, { willChange: 'opacity, transform', ...fromVars });
        return timeline.fromTo(
          targets,
          { willChange: 'opacity, transform', ...fromVars },
          { duration: animationDuration, stagger: index => delays[index] || 0, ...toVars },
          0
        );
      };

      if (effect === 'flip') {
        add(
          {
            rotationX: -90 * sign,
            transformPerspective: () => size() * 4,
            transformOrigin: () => `50% 50% ${(-size() * 0.55 * reach).toFixed(2)}`,
            backfaceVisibility: 'hidden'
          },
          { ease, rotationX: 0 }
        );
        add({ opacity: 0 }, { ease: p => smoothstep(0.05, 0.55, timing(p)), opacity: 1 });
      } else if (effect === 'scatter') {
        add(
          {
            x: at(index => ((random(index, 1) * 2 - 1) * 1.3 - edge(index) * 0.9) * size() * reach),
            y: at(index => sign * (0.35 + random(index, 2)) * size() * 1.1 * reach),
            rotation: at(index => (random(index, 3) < 0.5 ? -1 : 1) * (40 + random(index, 4) * 120)),
            scale: at(index => 0.35 + random(index, 5) * 0.9),
            transformOrigin: '50% 50%'
          },
          { ease, x: 0, y: 0, rotation: 0, scale: 1 }
        );
        add({ opacity: 0 }, { ease: p => smoothstep(0, 0.4, timing(p)), opacity: 1 });
      } else if (effect === 'blur') {
        add(
          {
            willChange: 'opacity, transform, filter',
            opacity: 0,
            y: () => sign * size() * 0.3 * reach,
            scale: 1.45,
            filter: () => `blur(${(size() * 0.2).toFixed(2)}px)`,
            transformOrigin: '50% 50%'
          },
          { ease, opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
        );
      } else if (effect === 'wave') {
        add(
          {
            yPercent: 120 * reach * sign,
            scaleY: stretch,
            scaleX: squeeze,
            transformOrigin: sign > 0 ? '50% 100%' : '50% 0%'
          },
          { ease: swell, yPercent: 0, scaleY: 1, scaleX: 1 }
        );
        add({ rotation: 0 }, { ease: sway, rotation: -16 * sign });
        add({ opacity: 0 }, { ease: p => clamp01(timing(p) * 2.5), opacity: 1 });
      } else {
        add(
          {
            opacity: 0,
            yPercent: 120 * reach * sign,
            scaleY: stretch,
            scaleX: squeeze,
            transformOrigin: sign > 0 ? '50% 0%' : '50% 100%'
          },
          { ease, opacity: 1, yPercent: 0, scaleY: 1, scaleX: 1 }
        );
      }

      if (shiftColor) {
        add({ '--scroll-float-mix': 1 }, { ease: p => smoothstep(0.5, 1, timing(p)), '--scroll-float-mix': 0 });
      }
    });

    return () => mm.revert();
  }, [
    mounted,
    scrollContainerRef,
    text,
    effect,
    splitBy,
    direction,
    order,
    shiftColor,
    animationDuration,
    ease,
    scrollStart,
    scrollEnd,
    stagger,
    distance,
    stretch,
    smoothing
  ]);

  return (
    <h2
      ref={containerRef}
      className={`scroll-float ${effect === 'float' ? '' : 'scroll-float--open'} ${containerClassName}`}
    >
      {text !== null && <span className="scroll-float-sr">{text}</span>}
      <span
        ref={textRef}
        className={`scroll-float-text ${textClassName}`}
        style={text === null ? shiftStyle : undefined}
        aria-hidden={text !== null ? true : undefined}
      >
        {splitText ?? children}
      </span>
    </h2>
  );
};

export default ScrollFloat;
```

## Component CSS

```css
.scroll-float {
  margin: 20px 0;
  overflow: hidden;
}

.scroll-float--open {
  overflow: visible;
  overflow-x: clip;
}

.scroll-float-text {
  display: inline-block;
  font-size: clamp(1.6rem, 8vw, 10rem);
  font-weight: 900;
  text-align: center;
  line-height: 1.5;
}

.scroll-float-word {
  display: inline-block;
  white-space: nowrap;
}

.scroll-float-char {
  display: inline-block;
}

.scroll-float-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

## Notes for this project

Dependencies: `gsap` is installed; `ScrollTrigger` ships with GSAP 3.15. No `@gsap/react`.

Good fits: a section heading between two chapters, one per page, with `effect="float"` or `"wave"`
and `splitBy="words"` for long headings. Not the hero `h1`, not body copy.

Before it could ship here:

1. **Rank 3 — hard-coded `<h2>`.** The component always renders an `h2` and offers no `as` prop. That
   breaks the outline if the section already has an `h2` and needs an `h3`, or if it is the page
   `h1`. A rebuild must expose a tag/`asChild` prop and pass the real level.
2. **Content before scripts.** The real text sits in `.scroll-float-sr` and the visual layer is
   `aria-hidden`. Under `reduce` the GSAP block never runs, so the visual text is fully visible and
   readable; that is the final state. Good. Before JS loads, the text is also visible because the
   from-state is only applied inside the matchMedia callback. Keep both behaviours.
3. **Motion safety.** All movement is transform/opacity (and `filter` for blur), scrubbed by
   ScrollTrigger, not pinned, and there is no scroll-jacking. `will-change` is set by GSAP. The
   `overflow: hidden` on the default float variant clips descenders — that is why the open variant
   exists. Verify `g`, `y`, `p` tails at 375px.
4. **Lenis.** The project runs Lenis (`src/components/providers/smooth-scroll.tsx`) without a
   ScrollTrigger bridge. Before using this, add `lenis.on('scroll', ScrollTrigger.update)` and drive
   the ticker from the same loop, otherwise the scrub lags the smooth scroll.
5. **Type defaults.** The CSS hard-codes `clamp(1.6rem, 8vw, 10rem)`, `900` and `center`. That is a
   display style; take the section scale from `DESIGN.md` and remove the demo margin.
6. **Colour.** `fromColor` uses `color-mix(in oklab, … currentColor)`. Pass a token; the end state is
   `currentColor`, so the final text inherits correctly both themes.
7. **Cleanup.** `gsap.matchMedia().revert()` (via the effect return) reverts the timeline and the
   inline from-state on unmount and when the preference changes. Keep it.
8. **Copy.** `children` is the only content. Use a real `PROFILE.md` heading; there is no demo copy
   except the usage example's "React Bits".
