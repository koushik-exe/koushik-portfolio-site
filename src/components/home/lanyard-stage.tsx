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

/**
 * The pre-hydration and no-WebGL state: the same card as a flat SVG. The
 * hardware silhouettes mirror the 3D object (locked D-carabiner hanger,
 * capped dossier top, corner guards, slot liner and shackle) so the swap to
 * the canvas does not change the shape of the card.
 */
function StaticBadge() {
  return (
    <div className="absolute inset-0 flex flex-col items-center">
      <div
        className="h-[86px] w-[26px] rounded-t-[2px] sm:h-[94px] md:h-[98px] lg:h-[102px]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgb(255 255 255 / 0.05) 0 1px, transparent 1px 4px), repeating-linear-gradient(45deg, rgb(255 255 255 / 0.04) 0 1px, transparent 1px 3px), linear-gradient(90deg, #0a1428, #1d3159 42%, #2c4576 50%, #1d3159 58%, #0a1428)",
          boxShadow:
            "inset 1px 0 0 rgb(255 255 255 / 0.12), inset -1px 0 0 rgb(0 0 0 / 0.35)",
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 72 80"
        className="relative z-10 -mt-[8px] -mb-[7px] h-[44px] w-auto sm:h-[48px] md:h-[50px] lg:h-[52px]"
      >
        <defs>
          <linearGradient id="static-badge-steel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f7f9fb" />
            <stop offset="0.34" stopColor="#c5cad3" />
            <stop offset="0.62" stopColor="#8a919c" />
            <stop offset="1" stopColor="#e8ebf0" />
          </linearGradient>
          <linearGradient id="static-badge-dark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2c3039" />
            <stop offset="1" stopColor="#12141a" />
          </linearGradient>
        </defs>
        {/* Quick-link eye around the tag shackle, then swivel stem and drum. */}
        <ellipse
          cx="36"
          cy="66"
          rx="6"
          ry="7.3"
          fill="none"
          stroke="url(#static-badge-steel)"
          strokeWidth="4.2"
        />
        <rect x="30.2" y="43" width="11.6" height="12" rx="3.4" fill="url(#static-badge-steel)" />
        <rect x="28.8" y="51.6" width="14.4" height="7.6" rx="3.2" fill="url(#static-badge-dark)" />
        {/* D frame, gate column, ribbed collar, hinge barrel and latch nose. */}
        <path
          d="M48.4 29 C44 22 30 21 24.5 27 C20 32 21.5 41.5 27 45.8 C33 50 44 47.5 48.4 41"
          fill="none"
          stroke="url(#static-badge-steel)"
          strokeWidth="7.2"
          strokeLinecap="round"
        />
        <line
          x1="48.4"
          y1="29"
          x2="48.4"
          y2="46"
          stroke="url(#static-badge-steel)"
          strokeWidth="6.4"
          strokeLinecap="round"
        />
        <rect x="42.2" y="26" width="12.4" height="12.4" rx="6.2" fill="url(#static-badge-steel)" />
        <rect x="42" y="28.6" width="12.8" height="2.4" rx="1.2" fill="#15171c" />
        <rect x="42" y="32.4" width="12.8" height="2.4" rx="1.2" fill="#15171c" />
        <rect x="42" y="36.2" width="12.8" height="2.4" rx="1.2" fill="#15171c" />
        <circle cx="48.4" cy="43.6" r="5.4" fill="url(#static-badge-steel)" />
        <circle cx="48.4" cy="43.6" r="2.1" fill="#15171c" />
        <circle cx="48.4" cy="24.6" r="4.8" fill="url(#static-badge-steel)" />
        {/* Dark saddle and ribbed crown roller with flanged end caps. */}
        <rect x="25.4" y="18.4" width="21.2" height="10.8" rx="5.4" fill="url(#static-badge-dark)" />
        <rect x="1.4" y="4.4" width="6.4" height="16.6" rx="3" fill="url(#static-badge-dark)" />
        <rect x="64.2" y="4.4" width="6.4" height="16.6" rx="3" fill="url(#static-badge-dark)" />
        <rect x="6.6" y="4.4" width="58.8" height="16.6" rx="8.3" fill="url(#static-badge-steel)" />
        {[20, 36, 52].map((x) => (
          <line
            key={x}
            x1={x}
            y1="5.6"
            x2={x}
            y2="19.8"
            stroke="#15171c"
            strokeOpacity="0.28"
            strokeWidth="1.3"
          />
        ))}
      </svg>
      <div className="relative -mt-[6px] w-[182px] sm:w-[213px] md:w-[224px] lg:w-[228px]">
        <div className="overflow-hidden rounded-[18px] border border-border bg-[#f8fafc] shadow-[0_30px_60px_-24px_rgb(19_33_60/0.45)] dark:shadow-[0_30px_60px_-20px_rgb(0_0_0/0.85)]">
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
        <svg
          aria-hidden="true"
          viewBox="0 0 440 618.75"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="static-badge-cap" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f7f9fb" />
              <stop offset="0.45" stopColor="#c5cad3" />
              <stop offset="0.7" stopColor="#8a919c" />
              <stop offset="1" stopColor="#e8ebf0" />
            </linearGradient>
            <linearGradient id="static-badge-guard" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2c3039" />
              <stop offset="1" stopColor="#12141a" />
            </linearGradient>
          </defs>
          {/* Metal top cap following the rounded card outline. */}
          <path
            d="M8 46 L8 32.2 A24.2 24.2 0 0 1 32.2 8 L407.8 8 A24.2 24.2 0 0 1 432 32.2 L432 46"
            stroke="url(#static-badge-cap)"
            strokeWidth="10.5"
          />
          <path d="M36 5.4 L404 5.4" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.6" />
          {/* Dark corner guards clamped over both top corners. */}
          <path
            d="M9 53 L9 32.5 A23.5 23.5 0 0 1 32.5 9 L57 9"
            stroke="url(#static-badge-guard)"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <path
            d="M431 53 L431 32.5 A23.5 23.5 0 0 0 407.5 9 L383 9"
            stroke="url(#static-badge-guard)"
            strokeWidth="13"
            strokeLinecap="round"
          />
          {/* Slot liner: raised collar, bevel and dark cut. */}
          <rect
            x="159"
            y="11.8"
            width="122"
            height="47.8"
            rx="17"
            fill="url(#static-badge-cap)"
            stroke="#0b1220"
            strokeOpacity="0.28"
            strokeWidth="1.4"
          />
          <rect
            x="163"
            y="15.8"
            width="114"
            height="39.8"
            rx="14"
            stroke="#ffffff"
            strokeOpacity="0.6"
            strokeWidth="1.8"
          />
          <rect
            x="173.2"
            y="26.1"
            width="93.6"
            height="19.3"
            rx="4"
            fill="#10141d"
            stroke="#0b1220"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
          {/* D-ring shackle seated through the slot. */}
          <path
            d="M206.5 36 L206.5 15 Q206.5 5 220 5 Q233.5 5 233.5 15 L233.5 36"
            stroke="url(#static-badge-cap)"
            strokeWidth="7.4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M207.2 35 L207.2 15 Q207.2 6 220 6 Q232.8 6 232.8 15 L232.8 35"
            stroke="#ffffff"
            strokeOpacity="0.5"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
