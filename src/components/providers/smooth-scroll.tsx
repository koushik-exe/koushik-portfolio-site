"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

type LenisInstance = import("lenis").default;

/**
 * Progressive smooth wheel scrolling.
 *
 * Lenis is loaded in its own chunk on mount (no idle-callback delay, so the
 * first wheel gesture is already smoothed), skipped on touch devices where it
 * has no wheel to smooth, and skipped (or torn down live) under reduced
 * motion. Native scrolling remains the fallback if the chunk cannot load, and
 * every pending instance is cleaned up on unmount.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<LenisInstance | null>(null);
  const popRef = useRef(false);

  useEffect(() => {
    const onPop = () => {
      popRef.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let lenis: LenisInstance | null = null;
    let cancelled = false;
    let loading = false;

    const stop = () => {
      lenisRef.current = null;
      lenis?.destroy();
      lenis = null;
    };

    const canRun = () => !reducedMotion.matches && finePointer.matches;

    const load = async () => {
      if (cancelled || loading || lenis || !canRun()) return;
      loading = true;
      try {
        const { default: Lenis } = await import("lenis");
        if (cancelled || !canRun()) return;
        lenis = new Lenis({
          autoRaf: true,
          smoothWheel: true,
          lerp: 0.09,
          wheelMultiplier: 1,
          allowNestedScroll: true,
          stopInertiaOnNavigate: true,
          anchors: false,
          respectReducedMotion: true,
        });
        lenisRef.current = lenis;
      } catch {
        // Native scrolling is the fallback when the chunk fails to load.
      } finally {
        loading = false;
      }
    };

    const sync = () => {
      if (!canRun()) {
        stop();
        return;
      }
      void load();
    };

    sync();
    reducedMotion.addEventListener("change", sync);
    finePointer.addEventListener("change", sync);

    return () => {
      cancelled = true;
      reducedMotion.removeEventListener("change", sync);
      finePointer.removeEventListener("change", sync);
      stop();
    };
  }, []);

  // A route change swaps the document; refresh Lenis's cached dimensions once
  // the new page has painted. Push navigations land at the top (an in-flight
  // wheel glide would otherwise keep pulling the old offset back); history
  // back/forward keeps the browser's restored position.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const lenis = lenisRef.current;
      if (!lenis) return;
      lenis.resize();
      if (popRef.current) {
        popRef.current = false;
        return;
      }
      if (window.scrollY !== 0) {
        lenis.scrollTo(0, { immediate: true, force: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return children;
}
