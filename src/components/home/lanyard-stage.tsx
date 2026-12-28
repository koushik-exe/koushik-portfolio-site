"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useCallback, useState, useSyncExternalStore } from "react";

const Lanyard = dynamic(() => import("./lanyard/lanyard"), {
  ssr: false,
  loading: () => null,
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
 * dynamic import; the static SVG badge is used before hydration, without WebGL,
 * and as an underlay beneath the canvas until the first textured frame renders.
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
  const [lanyardReady, setLanyardReady] = useState(false);
  const handleReady = useCallback(() => setLanyardReady(true), []);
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
          <>
            {!lanyardReady ? (
              <div
                data-lanyard-underlay="true"
                className="pointer-events-none absolute inset-x-0 -top-5 bottom-0 z-10 sm:-top-6"
              >
                <StaticBadge />
              </div>
            ) : null}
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
                onReady={handleReady}
                className="h-full w-full"
              />
            </div>
          </>
        ) : (
          <div
            data-lanyard-fallback="true"
            className="absolute inset-x-0 -top-5 bottom-0 z-10 sm:-top-6"
          >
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
 * Folded sheet-metal ribbon clamp silhouette, shared by the fill and clip.
 * 264 wide x 168.5 tall: 19.5 top-roll radius, softly chamfered bottom corners.
 */
const CLAMP_OUTLINE =
  "M19.5 0H244.5A19.5 19.5 0 0 1 264 19.5V160.5Q264 168.5 256 168.5H8Q0 168.5 0 160.5V19.5A19.5 19.5 0 0 1 19.5 0Z";

/**
 * The pre-hydration, loading and no-WebGL state: the same card as a flat SVG,
 * calibrated to the 3D rest pose (positions in px from the stage wrapper top,
 * which sits on the header rule bottom). A folded steel ribbon clamp covers
 * the ribbon top, the ribbon tucks behind the approved D-carabiner hanger, and
 * the card hangs 13px behind the hanger's lower eye, exactly as in 3D.
 *
 * No hooks or effects here: it must stay server-renderable.
 */
function StaticBadge() {
  return (
    <div data-static-badge="true" className="absolute inset-0">
      {/* Woven ribbon: theme palette mirrored from the 3D strapColor. */}
      <div
        className="lanyard-static-ribbon absolute left-1/2 top-0 z-10 h-[103px] w-[27px] -translate-x-1/2 rounded-b-[2px] sm:h-[96px] sm:w-[31px] md:h-[100px] md:w-[33px] lg:h-[101px]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgb(255 255 255 / 0.05) 0 1px, transparent 1px 4px), repeating-linear-gradient(45deg, rgb(255 255 255 / 0.04) 0 1px, transparent 1px 3px), linear-gradient(90deg, var(--lanyard-ribbon-edge), var(--lanyard-ribbon-mid) 42%, var(--lanyard-ribbon-highlight) 50%, var(--lanyard-ribbon-mid) 58%, var(--lanyard-ribbon-edge))",
          boxShadow:
            "inset 1px 0 0 rgb(255 255 255 / 0.12), inset -1px 0 0 rgb(0 0 0 / 0.35)",
        }}
      />
      {/* Approved D-carabiner hanger: paths, gradients and ids unchanged. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 72 80"
        className="absolute left-1/2 top-[95px] z-10 h-[44px] w-auto -translate-x-1/2 sm:top-[88px] sm:h-[48px] md:top-[92px] md:h-[50px] lg:top-[93px] lg:h-[52px]"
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
        {/* Quick-link eye around the card ring, then swivel stem and drum. */}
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
      <div className="absolute left-1/2 top-[126px] z-10 w-[182px] -translate-x-1/2 overflow-hidden rounded-[18px] border border-border bg-[#f8fafc] shadow-[0_30px_60px_-24px_rgb(19_33_60/0.45)] sm:top-[123px] sm:w-[213px] md:top-[129px] md:w-[224px] lg:top-[132px] lg:w-[228px] dark:shadow-[0_30px_60px_-20px_rgb(0_0_0/0.85)]">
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
      {/* Folded sheet-metal ribbon crimp: stamped steel, rivets, press flutes. */}
      <svg
        aria-hidden="true"
        data-static-ribbon-clamp="true"
        viewBox="0 0 264 170"
        className="pointer-events-none absolute -top-[0.5px] left-1/2 z-20 h-auto w-[30px] -translate-x-1/2 drop-shadow-[0_3px_3px_rgba(0,0,0,0.28)] sm:w-[35px] md:w-[37px] lg:w-[38px]"
      >
        <defs>
          {/* Brushed steel jaw: bright top roll, fold crease at y≈24–28, soft lower sheen. */}
          <linearGradient id="static-ribbon-clamp-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f7f9fb" />
            <stop offset="0.07" stopColor="#eef1f5" />
            <stop offset="0.13" stopColor="#d4d9e0" />
            <stop offset="0.165" stopColor="#9aa1ac" />
            <stop offset="0.195" stopColor="#b9c0ca" />
            <stop offset="0.36" stopColor="#c5cad3" />
            <stop offset="0.6" stopColor="#b1b8c2" />
            <stop offset="0.73" stopColor="#d2d7de" />
            <stop offset="0.88" stopColor="#bcc3cd" />
            <stop offset="1" stopColor="#8a919c" />
          </linearGradient>
          <linearGradient id="static-ribbon-clamp-roll" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.08" />
            <stop offset="0.32" stopColor="#ffffff" stopOpacity="0.72" />
            <stop offset="0.58" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="0.82" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="1" stopColor="#000000" stopOpacity="0.24" />
          </linearGradient>
          <linearGradient id="static-ribbon-clamp-seam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#12141a" stopOpacity="0" />
            <stop offset="0.45" stopColor="#12141a" stopOpacity="0.6" />
            <stop offset="0.6" stopColor="#2c3039" stopOpacity="0.45" />
            <stop offset="1" stopColor="#12141a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="static-ribbon-clamp-jaw" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.3" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="static-ribbon-clamp-cheek-l" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f1f4f7" />
            <stop offset="0.14" stopColor="#d0d6dd" />
            <stop offset="0.17" stopColor="#a8afb9" />
            <stop offset="0.24" stopColor="#c2c8d1" />
            <stop offset="0.62" stopColor="#b4bbc5" />
            <stop offset="0.8" stopColor="#c9cfd7" />
            <stop offset="1" stopColor="#8f96a1" />
          </linearGradient>
          <linearGradient id="static-ribbon-clamp-cheek-r" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e6eaef" />
            <stop offset="0.14" stopColor="#c3c9d2" />
            <stop offset="0.17" stopColor="#9ca3ae" />
            <stop offset="0.24" stopColor="#b6bdc7" />
            <stop offset="0.62" stopColor="#aab1bc" />
            <stop offset="0.8" stopColor="#bec5cf" />
            <stop offset="1" stopColor="#858c97" />
          </linearGradient>
          <linearGradient id="static-ribbon-clamp-recess" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2c3039" />
            <stop offset="1" stopColor="#12141a" />
          </linearGradient>
          <radialGradient id="static-ribbon-clamp-rivet" cx="0.36" cy="0.3" r="0.78">
            <stop offset="0" stopColor="#f7f9fb" />
            <stop offset="0.28" stopColor="#e4e8ee" />
            <stop offset="0.58" stopColor="#b8bfc9" />
            <stop offset="0.86" stopColor="#7d848f" />
            <stop offset="1" stopColor="#646b76" />
          </radialGradient>
          <clipPath id="static-ribbon-clamp-clip">
            <path d={CLAMP_OUTLINE} />
          </clipPath>
        </defs>

        {/* Main folded-sleeve silhouette. */}
        <path d={CLAMP_OUTLINE} fill="url(#static-ribbon-clamp-body)" />

        <g clipPath="url(#static-ribbon-clamp-clip)">
          {/* Top roll: broad curved reflection and the darker fold crease under it. */}
          <rect x="0" y="3" width="264" height="19" fill="url(#static-ribbon-clamp-roll)" />
          <rect x="11.6" y="22" width="240.8" height="9.5" fill="url(#static-ribbon-clamp-seam)" />
          <line x1="12" y1="32" x2="252" y2="32" stroke="#f7f9fb" strokeOpacity="0.5" strokeWidth="1.4" />
          {/* Soft lower sheen across the jaw face. */}
          <rect x="12" y="110" width="240" height="42" fill="url(#static-ribbon-clamp-jaw)" />
          {/* Faint vertical brushed grain. */}
          <line x1="62" y1="38" x2="62" y2="156" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="2" />
          <line x1="132" y1="38" x2="132" y2="156" stroke="#12141a" strokeOpacity="0.08" strokeWidth="2" />
          <line x1="202" y1="38" x2="202" y2="156" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="2" />
          {/* Two shallow stamped press flutes: dark upper wall, light lower wall. */}
          {[104.5, 131.4].map((y) => (
            <g key={y}>
              <rect x="19" y={y - 0.8} width="226" height="4.6" rx="2.3" fill="#f7f9fb" fillOpacity="0.52" />
              <rect x="20.5" y={y - 2.4} width="223" height="2.2" rx="1.1" fill="#2c3039" fillOpacity="0.68" />
              <rect x="22" y={y + 3.4} width="220" height="2" rx="1" fill="#12141a" fillOpacity="0.22" />
            </g>
          ))}
          {/* Folded side cheeks, hairline seams and inner catch-light. */}
          <rect x="0" y="0" width="12" height="168.5" fill="url(#static-ribbon-clamp-cheek-l)" />
          <rect x="252" y="0" width="12" height="168.5" fill="url(#static-ribbon-clamp-cheek-r)" />
          <line x1="12" y1="5" x2="12" y2="165" stroke="#12141a" strokeOpacity="0.55" strokeWidth="1.8" />
          <line x1="252" y1="5" x2="252" y2="165" stroke="#12141a" strokeOpacity="0.55" strokeWidth="1.8" />
          <line x1="14.2" y1="34" x2="14.2" y2="157" stroke="#f7f9fb" strokeOpacity="0.45" strokeWidth="1.4" />
          <line x1="249.8" y1="34" x2="249.8" y2="157" stroke="#f7f9fb" strokeOpacity="0.34" strokeWidth="1.4" />
          {/* Hollow bottom lip where the ribbon exits the sleeve. */}
          <rect x="11.6" y="158.2" width="240.8" height="10.3" fill="url(#static-ribbon-clamp-recess)" />
          <rect x="11.6" y="158.2" width="240.8" height="2" fill="#0b0d12" fillOpacity="0.6" />
        </g>

        {/* Rivets: translucent dark seat washers with brushed steel domes. */}
        {[80.5, 183.5].map((cx) => (
          <g key={cx}>
            <circle
              cx={cx}
              cy="70.8"
              r="19.35"
              fill="#15171c"
              fillOpacity="0.5"
              stroke="#12141a"
              strokeOpacity="0.55"
              strokeWidth="1.8"
            />
            <circle cx={cx} cy="70.8" r="12.9" fill="url(#static-ribbon-clamp-rivet)" />
            <circle cx={cx - 4.4} cy="66.3" r="2.7" fill="#ffffff" fillOpacity="0.82" />
            <circle cx={cx + 4.6} cy="75.4" r="1.6" fill="#ffffff" fillOpacity="0.28" />
          </g>
        ))}

        {/* Crisp outer edge. */}
        <path d={CLAMP_OUTLINE} fill="none" stroke="#12141a" strokeOpacity="0.32" strokeWidth="1.6" />
      </svg>
    </div>
  );
}
