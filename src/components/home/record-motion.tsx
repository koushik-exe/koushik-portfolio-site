"use client";

import { animate } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

import { revealEase } from "@/lib/motion";

type AnimationControls = ReturnType<typeof animate>;

const rowDistance = 6;
const creditDistance = 4;

const rowStyles = ["opacity", "transform", "will-change"];
const lineStyles = ["transform", "transform-origin"];
const nodeStyles = ["opacity"];
const creditStyles = ["opacity", "transform", "will-change"];
const glowStyles = ["opacity"];

function clearStyles(element: HTMLElement, properties: string[]) {
  for (const property of properties) {
    element.style.removeProperty(property);
  }
}

/**
 * The Record entrance, DESIGN 3.4 and 6.7.
 *
 * The server renders the finished sheet: both roles, the timeline rule, the
 * nodes and all three credentials are visible before this file runs. Only a
 * sheet that starts below the fold is armed, so above-fold content, no-JS and
 * failed hydration keep the readable final state.
 *
 * The two role rows rise, the vertical rules draw, the nodes appear, the
 * credentials settle, and the current role's glow fades in. It runs once, so
 * there is no loop to pause. Reduced motion skips the arming and disarms a run
 * that is already in flight.
 */
export function RecordMotion({ children }: { children: ReactNode }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const root = host.querySelector<HTMLElement>("[data-record-root]");
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;
    if (root.getBoundingClientRect().top < window.innerHeight) return;

    const rows = Array.from(
      host.querySelectorAll<HTMLElement>("[data-record-row]"),
    );
    const lines = Array.from(
      host.querySelectorAll<HTMLElement>("[data-record-line]"),
    );
    const nodes = Array.from(
      host.querySelectorAll<HTMLElement>("[data-record-node]"),
    );
    const credits = Array.from(
      host.querySelectorAll<HTMLElement>("[data-record-credit]"),
    );
    const glow = host.querySelector<HTMLElement>("[data-record-glow]");

    for (const row of rows) {
      row.style.opacity = "0";
      row.style.transform = `translateY(${rowDistance}px)`;
      row.style.willChange = "opacity, transform";
    }

    for (const line of lines) {
      line.style.transform = "scaleY(0)";
      line.style.transformOrigin = "top center";
    }

    for (const node of nodes) {
      node.style.opacity = "0";
    }

    for (const credit of credits) {
      credit.style.opacity = "0";
      credit.style.transform = `translateY(${creditDistance}px)`;
      credit.style.willChange = "opacity, transform";
    }

    if (glow) glow.style.opacity = "0";

    const controls: AnimationControls[] = [];
    let observer: IntersectionObserver | null = null;

    const play = () => {
      observer?.disconnect();

      rows.forEach((row, index) => {
        controls.push(
          animate(
            row,
            { opacity: [0, 1], y: [rowDistance, 0] },
            {
              duration: 0.38,
              delay: 0.02 + index * 0.06,
              ease: revealEase,
              onComplete: () => clearStyles(row, rowStyles),
            },
          ),
        );
      });

      lines.forEach((line, index) => {
        controls.push(
          animate(
            line,
            { scaleY: [0, 1] },
            {
              duration: 0.4,
              delay: 0.16 + index * 0.08,
              ease: revealEase,
              onComplete: () => clearStyles(line, lineStyles),
            },
          ),
        );
      });

      nodes.forEach((node, index) => {
        controls.push(
          animate(
            node,
            { opacity: [0, 1] },
            {
              duration: 0.24,
              delay: 0.28 + index * 0.08,
              ease: "easeOut",
              onComplete: () => clearStyles(node, nodeStyles),
            },
          ),
        );
      });

      credits.forEach((credit, index) => {
        controls.push(
          animate(
            credit,
            { opacity: [0, 1], y: [creditDistance, 0] },
            {
              duration: 0.3,
              delay: 0.08 + index * 0.045,
              ease: revealEase,
              onComplete: () => clearStyles(credit, creditStyles),
            },
          ),
        );
      });

      if (glow) {
        controls.push(
          animate(
            glow,
            { opacity: [0, 1] },
            {
              duration: 0.52,
              delay: 0.12,
              ease: "easeOut",
              onComplete: () => clearStyles(glow, glowStyles),
            },
          ),
        );
      }
    };

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) play();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
    );
    observer.observe(root);

    const disarm = () => {
      observer?.disconnect();
      for (const control of controls) control.stop();
      controls.length = 0;
      for (const row of rows) clearStyles(row, rowStyles);
      for (const line of lines) clearStyles(line, lineStyles);
      for (const node of nodes) clearStyles(node, nodeStyles);
      for (const credit of credits) clearStyles(credit, creditStyles);
      if (glow) clearStyles(glow, glowStyles);
    };

    const onReducedMotionChange = () => {
      if (reducedMotion.matches) disarm();
    };

    reducedMotion.addEventListener("change", onReducedMotionChange);

    return () => {
      reducedMotion.removeEventListener("change", onReducedMotionChange);
      disarm();
    };
  }, []);

  return <div ref={hostRef}>{children}</div>;
}
