"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const Lanyard = dynamic(() => import("./lanyard/lanyard"), {
  ssr: false,
  loading: () => <StaticBadge />,
});

let webglSupport: boolean | undefined;

const CARD_SIZES = { mobile: 0.55, tablet: 0.6, desktop: 0.6 } as const;
type CardBreakpoint = keyof typeof CARD_SIZES;

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

function getWebglSnapshot() {
  if (webglSupport === undefined) webglSupport = supportsWebGL();
  return webglSupport;
}

const getWebglServerSnapshot = () => false;
const subscribe = () => () => {};

function getCardSizeSnapshot(): CardBreakpoint {
  if (window.matchMedia("(min-width: 1024px)").matches) return "desktop";
  if (window.matchMedia("(min-width: 640px)").matches) return "tablet";
  return "mobile";
}

const getCardSizeServerSnapshot = (): CardBreakpoint => "desktop";

const subscribeCardSize = (onChange: () => void) => {
  const large = window.matchMedia("(min-width: 1024px)");
  const small = window.matchMedia("(min-width: 640px)");
  large.addEventListener("change", onChange);
  small.addEventListener("change", onChange);
  return () => {
    large.removeEventListener("change", onChange);
    small.removeEventListener("change", onChange);
  };
};

/**
 * Editorial product-display wrapper for the existing physically simulated
 * lanyard. The Three.js implementation remains isolated in a client-only
 * dynamic import; the SVG badge is used before hydration and without WebGL.
 *
 * On phones the strap is slightly longer and the breeze is off, so the card
 * hangs level at rest instead of drifting. From `sm` a light breeze keeps it
 * alive. Reduced motion still forces the still state.
 *
 * The object is decorative. Every fact printed on the card is also in the hero
 * copy, so the stage is `aria-hidden` and the canvas adds no keyboard stops.
 */
export function LanyardStage() {
  const webgl = useSyncExternalStore(
    subscribe,
    getWebglSnapshot,
    getWebglServerSnapshot,
  );
  const breakpoint = useSyncExternalStore(
    subscribeCardSize,
    getCardSizeSnapshot,
    getCardSizeServerSnapshot,
  );
  const { resolvedTheme } = useTheme();
  const compact = breakpoint === "mobile";
  const isDark = resolvedTheme === "dark";

  return (
    <div
      aria-hidden="true"
      data-lanyard-stage="true"
      className="relative isolate mx-auto mt-5 w-full max-w-[25rem] sm:mt-6 md:max-w-[30rem]"
    >
      {/* Soft studio lighting and a fine editorial grid. */}
      <div className="pointer-events-none absolute inset-x-[5%] top-8 h-[76%] rounded-[48%] bg-[radial-gradient(ellipse_at_center,var(--lanyard-glow,rgba(93,119,166,0.17))_0%,transparent_68%)] blur-2xl" />
      <div className="pointer-events-none absolute inset-x-5 top-7 h-[78%] opacity-[0.32] [background-image:linear-gradient(to_right,transparent_49.8%,var(--lanyard-grid,rgba(120,130,150,0.15))_50%,transparent_50.2%),linear-gradient(to_bottom,transparent_49.8%,var(--lanyard-grid,rgba(120,130,150,0.15))_50%,transparent_50.2%)] [background-size:42px_42px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_74%)]" />

      <div className="relative h-[410px] w-full sm:h-[440px] md:h-[465px] lg:h-[475px]">
        <div className="pointer-events-none absolute left-2 top-7 z-20 hidden flex-col gap-1 font-mono text-[0.625rem] leading-tight tracking-[0.18em] text-muted-foreground uppercase sm:flex">
          <span>Object</span>
          <span className="text-foreground">01 — ID</span>
        </div>
        <div className="pointer-events-none absolute right-2 top-7 z-20 hidden font-mono text-[0.625rem] tracking-[0.18em] text-muted-foreground uppercase sm:block [writing-mode:vertical-rl]">
          Personal identity system
        </div>

        {webgl ? (
          <div className="absolute -inset-x-5 -top-5 -bottom-9 z-30 sm:-inset-x-8 sm:-top-6">
            <Lanyard
              frontImage="/lanyard/card-front.png"
              backImage="/lanyard/card-back.png"
              strapImage="/lanyard/strap.svg"
              cardColor="#f8fafc"
              strapColor={isDark ? "#4a74ae" : "#13213c"}
              finish="matte"
              metal="silver"
              size={CARD_SIZES[breakpoint]}
              strapLength={compact ? 0.5 : 0.42}
              breeze={compact ? 0 : 0.12}
              damping={0.65}
              elasticity={0.55}
              intro={false}
              className="h-full w-full"
            />
          </div>
        ) : (
          <div className="absolute inset-x-0 -top-5 bottom-0 sm:-top-6">
            <StaticBadge />
          </div>
        )}

        <p className="pointer-events-none absolute inset-x-0 -bottom-4 hidden justify-center font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase motion-reduce:hidden lg:flex lg:motion-reduce:hidden">
          Drag to swing · click to flip
        </p>
      </div>
    </div>
  );
}

/** The pre-hydration and no-WebGL state: the same card as a flat SVG. */
function StaticBadge() {
  return (
    <div className="absolute inset-0 flex flex-col items-center">
      <div
        className="h-[118px] w-[26px] rounded-t-[2px] sm:h-[127px] md:h-[134px] lg:h-[137px]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgb(255 255 255 / 0.05) 0 1px, transparent 1px 4px), repeating-linear-gradient(45deg, rgb(255 255 255 / 0.04) 0 1px, transparent 1px 3px), linear-gradient(90deg, #0a1428, #1d3159 42%, #2c4576 50%, #1d3159 58%, #0a1428)",
          boxShadow:
            "inset 1px 0 0 rgb(255 255 255 / 0.12), inset -1px 0 0 rgb(0 0 0 / 0.35)",
        }}
      />
      <div
        className="relative z-10 h-[14px] w-[34px] rounded-[3px]"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #f5f7fa 0%, #c3c8d1 32%, #8b929d 52%, #e7eaef 66%, #7b828c 100%)",
          boxShadow:
            "0 1px 2px rgb(0 0 0 / 0.35), inset 0 0 0 1px rgb(255 255 255 / 0.35)",
        }}
      />
      <div className="relative -mt-[6px] w-[182px] overflow-hidden rounded-[18px] border border-border bg-[#f8fafc] shadow-[0_30px_60px_-24px_rgb(19_33_60/0.45)] sm:w-[213px] md:w-[224px] lg:w-[228px] dark:shadow-[0_30px_60px_-20px_rgb(0_0_0/0.85)]">
        <Image
          src="/lanyard/card-front.png"
          alt=""
          width={1024}
          height={1440}
          sizes="(min-width: 1024px) 228px, (min-width: 768px) 224px, (min-width: 640px) 213px, 182px"
          loading="eager"
          fetchPriority="high"
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}
