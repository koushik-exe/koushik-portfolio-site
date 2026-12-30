"use client";

/**
 * Adapted from React Bits AnimatedContent — https://reactbits.dev
 * Modified for this portfolio: rebuilt on Motion (`motion/react`) instead of
 * GSAP, with a content-first, reduced-motion-safe subset of the props.
 *
 * Intentionally omitted upstream options: the SSR `visibility: hidden`
 * wrapper, the `once` toggle, `scrub`, `container`, `disappearAfter`,
 * `trigger="mount"` and the lifecycle callbacks. Content stays visible in
 * server HTML; only blocks that start fully below the fold are armed after
 * mount. A revealed block re-arms once it has fully left the viewport and
 * replays on its next entry, and every style, listener, observer and
 * animation control is cleaned up.
 */

import { animate, type Easing } from "motion/react";
import {
  createElement,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { scheduleReveals } from "@/components/motion/reveal-budget";
import {
  maxConcurrentReveals,
  revealDistance,
  revealDuration,
  revealEase,
} from "@/lib/motion";

type Wipe = "none" | "up" | "down" | "left" | "right" | "center";
type StaggerFrom = "start" | "end" | "center" | "edges" | "random";

export type AnimatedContentProps = {
  children: ReactNode;
  className?: string;
  /** Semantic wrapper tag; with stagger > 0 its direct element children stagger. */
  as?: "div" | "ul" | "ol" | "dl" | "li";
  /** Hide the wrapper (for filterable bands); hidden blocks are not armed. */
  hidden?: boolean;
  distance?: number;
  direction?: "vertical" | "horizontal";
  reverse?: boolean;
  duration?: number;
  ease?: Easing;
  initialOpacity?: number;
  animateOpacity?: boolean;
  scale?: number;
  blur?: number;
  rotate?: number;
  tilt?: number;
  wipe?: Wipe;
  threshold?: number;
  delay?: number;
  stagger?: number;
  staggerFrom?: StaggerFrom;
};

type AnimationControls = ReturnType<typeof animate>;

const WIPES: Record<Exclude<Wipe, "none">, string> = {
  up: "linear-gradient(to top, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))",
  down: "linear-gradient(to bottom, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))",
  left: "linear-gradient(to left, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))",
  right: "linear-gradient(to right, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))",
  center:
    "radial-gradient(farthest-corner at 50% 50%, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))",
};

type MotionOptions = {
  distance: number;
  direction: "vertical" | "horizontal";
  reverse: boolean;
  initialOpacity: number;
  animateOpacity: boolean;
  scale: number;
  blur: number;
  rotate: number;
  tilt: number;
};

function tiltAngle(
  tilt: number,
  direction: MotionOptions["direction"],
  sign: number
) {
  return direction === "horizontal" ? -tilt * sign : tilt * sign;
}

/** Matches the transform Motion builds for the from-keyframes. */
function initialTransform(options: MotionOptions, sign: number) {
  const parts: string[] = [];
  if (options.tilt !== 0) parts.push("perspective(900px)");
  if (options.direction === "horizontal") {
    parts.push(`translateX(${options.distance * sign}px)`);
  } else {
    parts.push(`translateY(${options.distance * sign}px)`);
  }
  if (options.scale !== 1) parts.push(`scale(${options.scale})`);
  if (options.rotate !== 0) parts.push(`rotate(${options.rotate * sign}deg)`);
  if (options.tilt !== 0) {
    const angle = tiltAngle(options.tilt, options.direction, sign);
    parts.push(
      options.direction === "horizontal"
        ? `rotateY(${angle}deg)`
        : `rotateX(${angle}deg)`
    );
  }
  return parts.join(" ");
}

function buildKeyframes(options: MotionOptions, sign: number) {
  const keyframes: Record<string, number | string | Array<number | string>> = {};
  if (options.animateOpacity) {
    keyframes.opacity = [options.initialOpacity, 1];
  }
  const signedDistance = options.distance * sign;
  if (options.direction === "horizontal") {
    keyframes.x = [signedDistance, 0];
  } else {
    keyframes.y = [signedDistance, 0];
  }
  if (options.scale !== 1) keyframes.scale = [options.scale, 1];
  if (options.rotate !== 0) keyframes.rotate = [options.rotate * sign, 0];
  if (options.tilt !== 0) {
    keyframes.transformPerspective = 900;
    const angle = tiltAngle(options.tilt, options.direction, sign);
    if (options.direction === "horizontal") {
      keyframes.rotateY = [angle, 0];
    } else {
      keyframes.rotateX = [angle, 0];
    }
  }
  if (options.blur > 0) {
    keyframes.filter = [`blur(${options.blur}px)`, "blur(0px)"];
  }
  return keyframes;
}

function getStaggerOrders(count: number, from: StaggerFrom) {
  const indices = Array.from({ length: count }, (_, index) => index);
  if (from === "end") {
    indices.reverse();
  } else if (from === "center") {
    const center = (count - 1) / 2;
    indices.sort(
      (a, b) => Math.abs(a - center) - Math.abs(b - center) || a - b
    );
  } else if (from === "edges") {
    indices.sort(
      (a, b) =>
        Math.min(a, count - 1 - a) - Math.min(b, count - 1 - b) || a - b
    );
  } else if (from === "random") {
    for (let index = indices.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      const current = indices[index];
      indices[index] = indices[swapIndex];
      indices[swapIndex] = current;
    }
  }

  const orders = new Array<number>(count).fill(0);
  indices.forEach((targetIndex, order) => {
    orders[targetIndex] = order;
  });
  return orders;
}

function clearTargetStyles(element: HTMLElement) {
  const previousTransition = element.style.transition;
  // The global reduced-motion rule sets `transition-duration: 0.01ms !important`
  // on every element, so clearing armed inline values can start a CSS
  // transition that keeps the hidden state applied while pending. Disable
  // transitions through a style recalc before restoring the inline value.
  element.style.transition = "none";
  element.style.removeProperty("opacity");
  element.style.removeProperty("transform");
  element.style.removeProperty("filter");
  element.style.removeProperty("will-change");
  element.style.removeProperty("transform-perspective");
  element.style.removeProperty("mask-image");
  element.style.removeProperty("-webkit-mask-image");
  element.style.removeProperty("--ac-wipe");
  void element.offsetWidth;
  if (previousTransition) {
    element.style.transition = previousTransition;
  } else {
    element.style.removeProperty("transition");
  }
}

/**
 * Scroll-reveal wrapper for a section block. Content stays in server HTML;
 * blocks that start fully below the fold are armed after mount and reveal on
 * entry. Once revealed, a block re-arms after it has fully left the viewport
 * and replays on its next entry; focus inside never re-arms and reveals
 * immediately. Pass `as` to keep a semantic wrapper tag (`ul`, `ol`, `dl`,
 * `li`); with `stagger > 0` the direct element children are staggered. Shares
 * the concurrent reveal budget with `Reveal` and `RevealGroup`.
 */
export function AnimatedContent({
  children,
  className,
  as = "div",
  hidden = false,
  distance = revealDistance,
  direction = "vertical",
  reverse = false,
  duration = revealDuration,
  ease = revealEase,
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  blur = 0,
  rotate = 0,
  tilt = 0,
  wipe = "none",
  threshold = 0.1,
  delay = 0,
  stagger = 0,
  staggerFrom = "start",
}: AnimatedContentProps) {
  const [element, setElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const el = element;
    if (!el || hidden) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const staggeredTargets =
      stagger > 0
        ? Array.from(el.children)
            .filter(
              (child): child is HTMLElement => child instanceof HTMLElement
            )
            .slice(0, maxConcurrentReveals * 2)
        : [];
    const targets: HTMLElement[] =
      staggeredTargets.length > 0 ? staggeredTargets : [el];

    const options: MotionOptions = {
      distance,
      direction,
      reverse,
      initialOpacity,
      animateOpacity,
      scale,
      blur,
      rotate,
      tilt,
    };
    const sign = reverse ? -1 : 1;
    const mask = wipe === "none" ? null : WIPES[wipe];
    const startsBelowFold = el.getBoundingClientRect().top >= window.innerHeight;

    let mode: "idle" | "armed" | "playing" = "idle";
    let disposed = false;
    let generation = 0;
    let entryObserver: IntersectionObserver | null = null;
    let exitObserver: IntersectionObserver | null = null;
    const controls: AnimationControls[] = [];
    const clearFrames = new Set<number>();

    const clearTargets = () => {
      for (const target of targets) clearTargetStyles(target);
    };

    const stopInFlight = () => {
      generation += 1;
      for (const control of controls) control.stop();
      controls.length = 0;
      for (const frame of clearFrames) cancelAnimationFrame(frame);
      clearFrames.clear();
    };

    const arm = () => {
      if (disposed || reducedMotion.matches) return;
      stopInFlight();
      mode = "armed";
      for (const target of targets) {
        target.style.opacity = animateOpacity ? String(initialOpacity) : "1";
        target.style.transform = initialTransform(options, sign);
        target.style.willChange = "opacity, transform";
        if (blur > 0) target.style.filter = `blur(${blur}px)`;
        if (mask) {
          target.style.maskImage = mask;
          target.style.webkitMaskImage = mask;
          target.style.setProperty("--ac-wipe", "0");
        }
      }
    };

    /**
     * Motion writes the final keyframe to the element after the completion
     * callback runs, so clear inline styles on the next frame instead of
     * synchronously inside onComplete.
     */
    const scheduleClear = (target: HTMLElement, run: number) => {
      const frame = requestAnimationFrame(() => {
        clearFrames.delete(frame);
        if (!disposed && run === generation) clearTargetStyles(target);
      });
      clearFrames.add(frame);
    };

    /** Show the final state immediately (focus, reduced motion). */
    const finishNow = () => {
      if (disposed || mode === "idle") return;
      stopInFlight();
      clearTargets();
      mode = "idle";
    };

    /** Re-arm only after the block has fully left the viewport. */
    const handleExit = () => {
      if (disposed || mode === "armed") return;
      stopInFlight();
      clearTargets();
      mode = "idle";
      const active = document.activeElement;
      if (active instanceof Node && el.contains(active)) return;
      arm();
    };

    const play = () => {
      if (disposed || mode !== "armed" || reducedMotion.matches) return;
      mode = "playing";
      const run = ++generation;

      const orders =
        stagger > 0 && targets.length > 1
          ? getStaggerOrders(targets.length, staggerFrom)
          : null;
      const offsets = targets.map((_, index) =>
        Math.max(delay, 0) + (orders ? orders[index] * stagger : 0)
      );
      const { starts, now } = scheduleReveals(offsets, duration);
      let remaining = targets.length;

      targets.forEach((target, index) => {
        const targetDelay = starts[index] - now;
        controls.push(
          animate(target, buildKeyframes(options, sign), {
            duration,
            delay: targetDelay,
            ease,
            onComplete: () => {
              if (disposed || run !== generation) return;
              scheduleClear(target, run);
              remaining -= 1;
              if (remaining === 0) mode = "idle";
            },
          })
        );
        if (mask) {
          controls.push(
            animate(0, 1, {
              duration,
              delay: targetDelay,
              ease,
              onUpdate: (value) => {
                if (!disposed && run === generation) {
                  target.style.setProperty("--ac-wipe", String(value));
                }
              },
            })
          );
        }
      });
    };

    const onFocusIn = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Node) || !el.contains(target)) return;
      // Keyboard focus must never wait for a delay, stagger or animation.
      finishNow();
    };

    const cleanup = () => {
      disposed = true;
      stopInFlight();
      entryObserver?.disconnect();
      entryObserver = null;
      exitObserver?.disconnect();
      exitObserver = null;
      document.removeEventListener("focusin", onFocusIn);
      reducedMotion.removeEventListener("change", onReducedMotionChange);
      clearTargets();
    };

    const onReducedMotionChange = () => {
      if (!reducedMotion.matches) return;
      finishNow();
      cleanup();
    };

    document.addEventListener("focusin", onFocusIn);
    reducedMotion.addEventListener("change", onReducedMotionChange);

    if (startsBelowFold) arm();

    entryObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) play();
        }
      },
      {
        rootMargin: `0px 0px -${Math.min(Math.max(threshold, 0), 1) * 100}% 0px`,
        threshold: 0.01,
      }
    );
    exitObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) handleExit();
        }
      },
      { threshold: 0 }
    );
    entryObserver.observe(el);
    exitObserver.observe(el);

    return cleanup;
  }, [
    element,
    hidden,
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
  ]);

  return createElement(
    as,
    {
      ref: setElement,
      className,
      hidden: hidden || undefined,
      "data-animated-content": "",
    },
    children
  );
}
