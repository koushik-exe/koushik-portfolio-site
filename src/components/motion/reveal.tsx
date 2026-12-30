"use client";

import { animate } from "motion/react";
import {
  createElement,
  useEffect,
  useRef,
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

type RevealProps = {
  children: ReactNode;
  className?: string;
};

type RevealGroupProps = RevealProps & {
  as?: "div" | "ol" | "ul" | "dl";
};

type RevealControls = ReturnType<typeof animate>;
type RevealMode = "idle" | "armed" | "playing";

function clearRevealStyles(element: HTMLElement) {
  const previousTransition = element.style.transition;
  // Suppress the global reduced-motion 0.01ms transition while clearing so
  // the armed state cannot linger as a pending CSS transition.
  element.style.transition = "none";
  element.style.removeProperty("opacity");
  element.style.removeProperty("transform");
  element.style.removeProperty("will-change");
  void element.offsetWidth;
  if (previousTransition) {
    element.style.transition = previousTransition;
  } else {
    element.style.removeProperty("transition");
  }
}

/**
 * Arms only elements that are fully below the viewport after mount, reveals
 * each on entry, and replays after it fully leaves the viewport and re-enters.
 * Content already on screen, content when reduced motion is set, and every
 * element before JavaScript runs keeps its server-rendered visible state.
 * Focus inside an element reveals it immediately and prevents re-arming while
 * focus remains there. DESIGN 6.3, 6.5 and 6.7.
 */
function armReveals(elements: HTMLElement[]) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches) return () => {};

  const modes = new Map<HTMLElement, RevealMode>();
  const controls = new Map<HTMLElement, RevealControls>();
  const clearFrames = new Map<HTMLElement, number>();
  const tokens = new Map<HTMLElement, number>();
  let tokenCounter = 0;
  let disposed = false;

  const stop = (element: HTMLElement) => {
    tokens.set(element, ++tokenCounter);
    const frame = clearFrames.get(element);
    if (frame !== undefined) {
      cancelAnimationFrame(frame);
      clearFrames.delete(element);
    }
    const control = controls.get(element);
    if (control) {
      control.stop();
      controls.delete(element);
    }
  };

  const arm = (element: HTMLElement) => {
    if (disposed || reducedMotion.matches) return;
    stop(element);
    modes.set(element, "armed");
    element.style.opacity = "0";
    element.style.transform = `translateY(${revealDistance}px)`;
    element.style.willChange = "opacity, transform";
  };

  const finishNow = (element: HTMLElement) => {
    if (disposed || modes.get(element) === "idle") return;
    stop(element);
    clearRevealStyles(element);
    modes.set(element, "idle");
  };

  const reveal = (element: HTMLElement) => {
    if (disposed || modes.get(element) !== "armed") return;
    modes.set(element, "playing");
    const token = ++tokenCounter;
    tokens.set(element, token);
    const { starts, now } = scheduleReveals([0], revealDuration);
    const control = animate(
      element,
      { opacity: [0, 1], y: [revealDistance, 0] },
      {
        duration: revealDuration,
        delay: starts[0] - now,
        ease: revealEase,
        onComplete: () => {
          if (disposed || tokens.get(element) !== token) return;
          controls.delete(element);
          const frame = requestAnimationFrame(() => {
            clearFrames.delete(element);
            if (disposed || tokens.get(element) !== token) return;
            clearRevealStyles(element);
            modes.set(element, "idle");
          });
          clearFrames.set(element, frame);
        },
      }
    );
    controls.set(element, control);
  };

  const handleExit = (element: HTMLElement) => {
    if (disposed || modes.get(element) === "armed") return;
    stop(element);
    clearRevealStyles(element);
    modes.set(element, "idle");
    if (element.contains(document.activeElement)) return;
    arm(element);
  };

  for (const element of elements) {
    if (element.getBoundingClientRect().top >= window.innerHeight) {
      arm(element);
    } else {
      modes.set(element, "idle");
    }
  }

  const entryObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) reveal(entry.target as HTMLElement);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.01 }
  );
  const exitObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) handleExit(entry.target as HTMLElement);
      }
    },
    { threshold: 0 }
  );
  for (const element of elements) {
    entryObserver.observe(element);
    exitObserver.observe(element);
  }

  const onFocusIn = (event: FocusEvent) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    for (const element of elements) {
      if (element.contains(target)) finishNow(element);
    }
  };

  const cleanup = () => {
    disposed = true;
    entryObserver.disconnect();
    exitObserver.disconnect();
    document.removeEventListener("focusin", onFocusIn);
    reducedMotion.removeEventListener("change", onReducedMotionChange);
    for (const element of elements) {
      stop(element);
      clearRevealStyles(element);
      modes.set(element, "idle");
    }
  };

  const onReducedMotionChange = () => {
    if (!reducedMotion.matches) return;
    for (const element of elements) finishNow(element);
    cleanup();
  };

  document.addEventListener("focusin", onFocusIn);
  reducedMotion.addEventListener("change", onReducedMotionChange);

  return cleanup;
}

/** One block that reveals on each viewport entry after it starts below the fold. */
export function Reveal({ children, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    return armReveals([element]);
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * A list or group whose direct children stagger in DOM order. Use it for
 * ruled rows so the container keeps its semantic tag. Each child replays on
 * its own next viewport entry.
 */
export function RevealGroup({
  children,
  className,
  as = "div",
}: RevealGroupProps) {
  const [element, setElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!element) return;
    const items = Array.from(element.children)
      .filter((child): child is HTMLElement => child instanceof HTMLElement)
      .slice(0, maxConcurrentReveals * 2);
    return armReveals(items);
  }, [element]);

  return createElement(as, { ref: setElement, className }, children);
}
