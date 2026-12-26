"use client";

import { useEffect, type ReactNode } from "react";

type LenisInstance = import("lenis").default;

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout: number }
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

/**
 * Progressive smooth wheel scrolling.
 *
 * Lenis is loaded off the critical path after hydration, skipped on touch
 * devices where it has no wheel to smooth, and skipped (or torn down live)
 * under reduced motion. Native scrolling remains the fallback if the chunk
 * cannot load, and every pending timer or instance is cleaned up on unmount.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let lenis: LenisInstance | null = null;
    let cancelled = false;
    let loading = false;
    let pending = false;
    let idleHandle: number | null = null;
    let timeoutHandle: number | null = null;

    const stop = () => {
      lenis?.destroy();
      lenis = null;
    };

    const canRun = () => !reducedMotion.matches && finePointer.matches;

    const cancelPending = () => {
      if (!pending) return;
      pending = false;
      const idle = window as IdleWindow;
      if (idleHandle !== null) {
        idle.cancelIdleCallback?.(idleHandle);
        idleHandle = null;
      }
      if (timeoutHandle !== null) {
        window.clearTimeout(timeoutHandle);
        timeoutHandle = null;
      }
    };

    const load = async () => {
      if (cancelled || loading || lenis || !canRun()) return;
      loading = true;
      try {
        const { default: Lenis } = await import("lenis");
        if (cancelled || !canRun()) return;
        lenis = new Lenis({
          autoRaf: true,
          smoothWheel: true,
          anchors: false,
          respectReducedMotion: true,
        });
      } catch {
        // Native scrolling is the fallback when the chunk fails to load.
      } finally {
        loading = false;
      }
    };

    const schedule = () => {
      if (cancelled || pending || loading || lenis || !canRun()) return;
      pending = true;
      const run = () => {
        pending = false;
        idleHandle = null;
        timeoutHandle = null;
        void load();
      };
      const idle = window as IdleWindow;
      if (typeof idle.requestIdleCallback === "function") {
        idleHandle = idle.requestIdleCallback(run, { timeout: 1500 });
      } else {
        timeoutHandle = window.setTimeout(run, 250);
      }
    };

    const sync = () => {
      if (!canRun()) {
        cancelPending();
        stop();
        return;
      }
      schedule();
    };

    sync();
    reducedMotion.addEventListener("change", sync);
    finePointer.addEventListener("change", sync);

    return () => {
      cancelled = true;
      cancelPending();
      reducedMotion.removeEventListener("change", sync);
      finePointer.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return children;
}
