"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useSyncExternalStore } from "react";

const Lanyard = dynamic(() => import("./lanyard/lanyard"), {
  ssr: false,
  loading: () => <StaticBadge />,
});

let webglSupport: boolean | undefined;

const CARD_SIZES = { mobile: 0.6, tablet: 0.56, desktop: 0.5 } as const;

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

function getWebglServerSnapshot() {
  return false;
}

const subscribe = () => () => {};

function getCardSizeSnapshot() {
  if (window.matchMedia("(min-width: 1024px)").matches) {
    return CARD_SIZES.desktop;
  }
  if (window.matchMedia("(min-width: 640px)").matches) {
    return CARD_SIZES.tablet;
  }
  return CARD_SIZES.mobile;
}

function getCardSizeServerSnapshot() {
  return CARD_SIZES.desktop;
}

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
 * The hero's lanyard stage.
 *
 * `three` is not in the shared bundle: the WebGL component is a client-only
 * dynamic import, and the stage first renders a plain SVG card with a CSS
 * strap. That fallback also becomes the final state when the browser cannot
 * create a WebGL context. Both states occupy the same box, so nothing shifts.
 *
 * `useSyncExternalStore` reads browser support without a hydration mismatch:
 * the server snapshot is `false`, then the client re-renders into the WebGL
 * state after hydration instead of setting state inside an effect.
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
  const size = useSyncExternalStore(
    subscribeCardSize,
    getCardSizeSnapshot,
    getCardSizeServerSnapshot,
  );

  return (
    <div
      aria-hidden="true"
      data-lanyard-stage="true"
      className="relative mx-auto h-[460px] w-full max-w-[22rem] sm:h-[500px] sm:max-w-[26rem] lg:h-[560px] lg:max-w-none"
    >
      {webgl ? (
        <div className="absolute -inset-x-8 -top-6 -bottom-16">
          <Lanyard
            frontImage="/lanyard/card-front.svg"
            backImage="/lanyard/card-back.svg"
            strapImage="/lanyard/strap.svg"
            cardColor="#f6f4ee"
            strapColor="#13213c"
            finish="matte"
            metal="silver"
            size={size}
            strapLength={0.42}
            breeze={0.28}
            damping={0.65}
            elasticity={0.55}
            intro={false}
            className="h-full w-full"
          />
        </div>
      ) : (
        <StaticBadge />
      )}

      <p className="pointer-events-none absolute inset-x-0 -bottom-6 hidden justify-center font-mono text-[0.625rem] tracking-[0.14em] text-muted-foreground/80 uppercase lg:flex">
        Drag to swing · click to flip
      </p>
    </div>
  );
}

/** The pre-hydration and no-WebGL state: the same card as a flat SVG. */
function StaticBadge() {
  return (
    <div className="absolute inset-0 flex flex-col items-center">
      <div
        className="h-[72px] w-[26px] rounded-t-[2px] sm:h-[92px]"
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
      <div className="relative -mt-[6px] w-[70%] overflow-hidden rounded-[18px] border border-border bg-card shadow-[0_30px_60px_-24px_rgb(19_33_60/0.45)] sm:w-[58%] lg:w-[54%] dark:shadow-[0_30px_60px_-20px_rgb(0_0_0/0.85)]">
        <Image
          src="/lanyard/card-front.svg"
          alt=""
          width={1024}
          height={1440}
          unoptimized
          loading="eager"
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}
