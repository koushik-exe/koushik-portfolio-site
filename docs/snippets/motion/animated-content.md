# AnimatedContent

- **Category:** motion
- **Source:** React Bits — <https://reactbits.dev> (component: AnimatedContent)
- **Collection:** React Bits (reactbits.dev)
- **Stored:** 2026-12-05
- **Dependencies:** `gsap` (installed), GSAP `ScrollTrigger`
- **Status:** reference only — stored, not rebuilt in `src/` yet.

Scroll-reveal wrapper for any block. Slides, scales, blurs, rotates or tilts its content into place,
can stagger its direct children, wipe it in behind a moving mask, scrub it to the scroll, or play it
once. Also supports a delayed disappear and mount-time play.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| children | ReactNode | - | The content to animate. |
| container | string \| HTMLElement \| window | window | Scroll container that drives the animation, as a selector or an element. Defaults to the page. |
| distance | number | 100 | How far the content travels into place, in px. |
| direction | 'vertical' \| 'horizontal' | 'vertical' | Axis the content travels along. |
| reverse | boolean | false | Comes in from the opposite side: from above, or from the left. |
| duration | number | 0.8 | Length of the animation, in seconds. |
| ease | string | 'power3.out' | Any GSAP ease. |
| initialOpacity | number | 0 | Opacity the content starts from. |
| animateOpacity | boolean | true | Fades the content in. Turn off to keep it fully opaque while it moves. |
| scale | number | 1 | Scale the content starts from. |
| blur | number | 0 | Blur the content starts from, in px. |
| rotate | number | 0 | Rotation the content starts from, in degrees. |
| tilt | number | 0 | Tips the content back in 3D, in degrees. |
| wipe | 'none' \| 'up' \| 'down' \| 'left' \| 'right' \| 'center' | 'none' | Reveals the content behind a soft moving edge instead of all at once. |
| threshold | number | 0.1 | How far into the viewport the top of the content must be before it animates, from 0 to 1. |
| delay | number | 0 | Wait before the animation starts, in seconds. |
| stagger | number | 0 | Animates each direct child in turn, this many seconds apart. |
| staggerFrom | 'start' \| 'end' \| 'center' \| 'edges' \| 'random' | 'start' | Which child goes first when staggering. |
| trigger | 'scroll' \| 'mount' | 'scroll' | Animate when the content scrolls into view, or right away. |
| once | boolean | true | Plays once. Turn off to replay every time the content scrolls in, and reverse when it scrolls back out. |
| scrub | boolean \| number | false | Ties the animation to the scroll position. A number smooths it, in seconds. |
| disappearAfter | number | 0 | Hides the content again this many seconds after it appears. 0 keeps it shown. |
| disappearDuration | number | 0.5 | Length of the hide animation, in seconds. |
| disappearEase | string | 'power3.in' | GSAP ease of the hide animation. |
| onStart | () => void | - | Called when the animation starts. |
| onComplete | () => void | - | Called when the animation finishes. |
| onDisappearanceComplete | () => void | - | Called when the hide animation finishes. |
| className | string | '' | Extra class names for the wrapper. |
| style | CSSProperties | - | Inline styles for the wrapper. |

## Source code

```jsx
'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const WIPES = {
  up: 'linear-gradient(to top, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  down: 'linear-gradient(to bottom, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  left: 'linear-gradient(to left, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  right: 'linear-gradient(to right, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  center:
    'radial-gradient(farthest-corner at 50% 50%, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))'
};

const AnimatedContent = ({
  children,
  container,
  distance = 100,
  direction = 'vertical',
  reverse = false,
  duration = 0.8,
  ease = 'power3.out',
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  blur = 0,
  rotate = 0,
  tilt = 0,
  wipe = 'none',
  threshold = 0.1,
  delay = 0,
  stagger = 0,
  staggerFrom = 'start',
  trigger = 'scroll',
  once = true,
  scrub = false,
  disappearAfter = 0,
  disappearDuration = 0.5,
  disappearEase = 'power3.in',
  onStart,
  onComplete,
  onDisappearanceComplete,
  className = '',
  style,
  ...props
}) => {
  const ref = useRef(null);
  const callbacksRef = useRef({ onStart, onComplete, onDisappearanceComplete });
  callbacksRef.current = { onStart, onComplete, onDisappearanceComplete };

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let scroller = container || document.getElementById('snap-main-container') || null;
    if (typeof scroller === 'string') scroller = document.querySelector(scroller);

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const ctx = gsap.context(() => {
      const targets = stagger > 0 && el.children.length ? Array.from(el.children) : [el];
      const horizontal = direction === 'horizontal';
      const axis = horizontal ? 'x' : 'y';
      const sign = reverse ? -1 : 1;
      const mask = WIPES[wipe];

      gsap.set(el, { visibility: 'visible' });

      if (reduce) {
        callbacksRef.current.onComplete?.();
        return;
      }

      const from = {
        [axis]: distance * sign,
        scale,
        opacity: animateOpacity ? initialOpacity : 1
      };
      const to = {
        [axis]: 0,
        scale: 1,
        opacity: 1,
        duration,
        ease
      };

      if (blur > 0) {
        from.filter = `blur(${blur}px)`;
        to.filter = 'blur(0px)';
      }
      if (rotate) {
        from.rotation = rotate * sign;
        to.rotation = 0;
      }
      if (tilt) {
        const tiltAxis = horizontal ? 'rotationY' : 'rotationX';
        from[tiltAxis] = horizontal ? -tilt * sign : tilt * sign;
        to[tiltAxis] = 0;
        from.transformPerspective = 900;
        to.transformPerspective = 900;
      }
      if (mask) {
        gsap.set(targets, { maskImage: mask, webkitMaskImage: mask });
        from['--ac-wipe'] = 0;
        to['--ac-wipe'] = 1;
      }
      if (stagger > 0) to.stagger = { each: stagger, from: staggerFrom };

      const settle = () => {
        if (scrub) return;
        gsap.set(targets, { clearProps: mask ? 'filter,transform,maskImage,webkitMaskImage' : 'filter,transform' });
      };

      const disappear = () => {
        if (disappearAfter <= 0) return;
        const out = {
          [axis]: -distance * sign,
          scale: 0.8,
          opacity: animateOpacity ? initialOpacity : 0,
          delay: disappearAfter,
          duration: disappearDuration,
          ease: disappearEase,
          onComplete: () => callbacksRef.current.onDisappearanceComplete?.()
        };
        if (blur > 0) out.filter = `blur(${blur}px)`;
        if (stagger > 0) out.stagger = { each: stagger, from: staggerFrom };
        gsap.to(targets, out);
      };

      const tl = gsap.timeline({
        paused: true,
        onStart: () => callbacksRef.current.onStart?.(),
        onComplete: () => {
          callbacksRef.current.onComplete?.();
          settle();
          if (once && !scrub) disappear();
        }
      });
      tl.fromTo(targets, from, to, scrub ? 0 : Math.max(delay, 0));

      if (trigger === 'mount') {
        tl.play();
        return;
      }

      const start = `top ${(1 - threshold) * 100}%`;

      if (scrub) {
        ScrollTrigger.create({
          trigger: el,
          scroller,
          start,
          end: `top ${Math.max((1 - threshold) * 100 - 45, 5)}%`,
          scrub: scrub === true ? true : Math.max(Number(scrub) || 0, 0.01),
          animation: tl
        });
        return;
      }

      ScrollTrigger.create({
        trigger: el,
        scroller,
        start,
        once,
        onEnter: () => tl.play(),
        onLeaveBack: once
          ? undefined
          : () => {
              if (mask) gsap.set(targets, { maskImage: mask, webkitMaskImage: mask });
              tl.reverse();
            }
      });
    }, el);

    return () => ctx.revert();
  }, [
    container,
    distance,
    direction,
    reverse,
    duration,
    ease,
    initialOpacity,
    animateOpacity,
    scale,
    blur,
    rotate,
    tilt,
    wipe,
    threshold,
    delay,
    stagger,
    staggerFrom,
    trigger,
    once,
    scrub,
    disappearAfter,
    disappearDuration,
    disappearEase
  ]);

  return (
    <div ref={ref} className={className} style={{ visibility: 'hidden', ...style }} {...props}>
      {children}
    </div>
  );
};

export default AnimatedContent;
```

## Component CSS

None — the wrapper is styled entirely by inline styles and the inline mask gradient. The wipe reads
`--ac-wipe` from the element itself.

## Notes for this project

Dependencies: `gsap` is installed; `ScrollTrigger` ships with GSAP 3.15. No `@gsap/react` needed.

Good fits: section intros, a single feature row, or a project card grid played once on enter. For a
quiet page use `distance={24}`, `duration={0.6}` and no blur. Not the hero `h1` and not body text a
visitor may land in the middle of.

Before it could ship here:

1. **Rank 3 — content is hidden until JS runs.** The wrapper is rendered with `visibility: hidden`
   and only `gsap.set(el, { visibility: 'visible' })` inside the layout effect reveals it. No-JS and
   crawler output is therefore invisible, and a slow bundle leaves a blank block. A rebuild must
   render the content visible by default and only apply the from-state once the effect is armed
   (or keep a `.js` / `@media (scripting: none)` guard).
2. **Reduced motion.** The `reduce` branch makes the wrapper visible and calls `onComplete` without
   any animation. That is the correct final state — keep it, and keep `disappearAfter` off under
   reduce so content cannot vanish.
3. **Lenis.** The project uses Lenis (`src/components/providers/smooth-scroll.tsx`) with no
   ScrollTrigger bridge. Add `lenis.on('scroll', ScrollTrigger.update)` and drive `gsap.ticker` from
   the same loop before using `scrub` or `trigger="scroll"`, or the reveal trails the smooth scroll.
4. **Stagger targets direct children.** `stagger > 0` animates `el.children`, so the wrapper must own
   the list/grid it staggers. Any child that is itself a scroll container or a sticky element should
   not be staggered.
5. **Wipe mask.** `maskImage` is set inline with a gradient that reads `--ac-wipe`, and `settle()`
   clears it after the run. Keep that cleanup; a leftover mask clips focus rings and shadows.
6. **Semantics.** The root is a `<div>` with `...props`, so pass `role` / `aria-*` if the block is
   more than a wrapper. Do not wrap a heading level that changes the document outline without
   keeping the tag.
7. **`container`.** `container` accepts a selector, an element or `window`, and defaults to
   `#snap-main-container` if present. This project has no such element; leave it unset or pass the
   real scroll root explicitly.
8. **Cleanup.** `gsap.context(...).revert()` on the effect return reverts the timeline, ScrollTrigger
   and inline styles. Keep it, and do not register plugins in the shared layout.
9. **Copy.** No demo copy is built in; `children` is the only content. Use real `PROFILE.md` text.
