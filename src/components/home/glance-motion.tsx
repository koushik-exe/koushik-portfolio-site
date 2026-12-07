"use client";

import { animate } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

import { revealEase } from "@/lib/motion";

type AnimationControls = ReturnType<typeof animate>;

const plateDistance = 8;
const cellDistance = 6;

const plateStyles = ["opacity", "transform", "will-change"];
const cellStyles = ["opacity", "transform", "will-change"];
const ruleStyles = ["transform", "transform-origin"];
const nodeStyles = ["opacity"];
const sheenStyles = ["opacity", "transform"];

function clearStyles(element: HTMLElement, properties: string[]) {
  for (const property of properties) {
    element.style.removeProperty(property);
  }
}

/**
 * The At a glance entrance, DESIGN 3.4 and 6.7.
 *
 * The server renders the finished plate: every figure, label, rule and
 * diagram is visible before this file runs. Only a plate that starts fully
 * below the fold is armed, and only after mount, so above-fold content,
 * no-JS and failed hydration all keep the readable final state.
 *
 * One reveal arms the plate, the four cells, the four accent rules, the
 * micro-diagrams and a single one-pass sheen. It never loops, so WCAG 2.2.2
 * has nothing to pause. Reduced motion skips the arming entirely and also
 * disarms a run that is already in flight.
 */
export function GlanceMotion({ children }: { children: ReactNode }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const plate = host.querySelector<HTMLElement>("[data-glance-plate]");
    if (!plate) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;
    if (plate.getBoundingClientRect().top < window.innerHeight) return;

    const cells = Array.from(
      host.querySelectorAll<HTMLElement>("[data-glance-cell]")
    );
    const rules = Array.from(
      host.querySelectorAll<HTMLElement>("[data-glance-rule]")
    );
    const growth = Array.from(
      host.querySelectorAll<HTMLElement>("[data-glance-grow]")
    );
    const nodes = Array.from(
      host.querySelectorAll<HTMLElement>("[data-glance-node]")
    );
    const sheen = host.querySelector<HTMLElement>("[data-glance-sheen]");

    plate.style.opacity = "0";
    plate.style.transform = `translateY(${plateDistance}px)`;
    plate.style.willChange = "opacity, transform";

    for (const cell of cells) {
      cell.style.opacity = "0";
      cell.style.transform = `translateY(${cellDistance}px)`;
      cell.style.willChange = "opacity, transform";
    }

    for (const rule of rules) {
      rule.style.transform = "scaleX(0)";
      rule.style.transformOrigin = "left center";
    }

    for (const bar of growth) {
      bar.style.transform = "scaleX(0)";
      bar.style.transformOrigin = "left center";
    }

    for (const node of nodes) {
      node.style.opacity = "0";
    }

    if (sheen) sheen.style.opacity = "0";

    const controls: AnimationControls[] = [];
    let observer: IntersectionObserver | null = null;

    const play = () => {
      observer?.disconnect();

      controls.push(
        animate(
          plate,
          { opacity: [0, 1], y: [plateDistance, 0] },
          {
            duration: 0.46,
            ease: revealEase,
            onComplete: () => clearStyles(plate, plateStyles),
          }
        )
      );

      cells.forEach((cell, index) => {
        controls.push(
          animate(
            cell,
            { opacity: [0, 1], y: [cellDistance, 0] },
            {
              duration: 0.34,
              delay: 0.05 + index * 0.06,
              ease: revealEase,
              onComplete: () => clearStyles(cell, cellStyles),
            }
          )
        );
      });

      rules.forEach((rule, index) => {
        controls.push(
          animate(
            rule,
            { scaleX: [0, 1] },
            {
              duration: 0.36,
              delay: 0.2 + index * 0.05,
              ease: revealEase,
              onComplete: () => clearStyles(rule, ruleStyles),
            }
          )
        );
      });

      growth.forEach((bar, index) => {
        controls.push(
          animate(
            bar,
            { scaleX: [0, 1] },
            {
              duration: 0.5,
              delay: 0.34 + index * 0.035,
              ease: revealEase,
              onComplete: () => clearStyles(bar, ruleStyles),
            }
          )
        );
      });

      nodes.forEach((node, index) => {
        controls.push(
          animate(
            node,
            { opacity: [0, 1] },
            {
              duration: 0.28,
              delay: 0.36 + index * 0.05,
              ease: "easeOut",
              onComplete: () => clearStyles(node, nodeStyles),
            }
          )
        );
      });

      if (sheen) {
        controls.push(
          animate(
            sheen,
            { opacity: [0, 0.7, 0], x: ["-130%", "280%"] },
            {
              duration: 1.2,
              delay: 0.4,
              ease: "easeInOut",
              onComplete: () => clearStyles(sheen, sheenStyles),
            }
          )
        );
      }
    };

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) play();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 }
    );
    observer.observe(plate);

    const disarm = () => {
      observer?.disconnect();
      for (const control of controls) control.stop();
      controls.length = 0;
      clearStyles(plate, plateStyles);
      for (const cell of cells) clearStyles(cell, cellStyles);
      for (const rule of rules) clearStyles(rule, ruleStyles);
      for (const bar of growth) clearStyles(bar, ruleStyles);
      for (const node of nodes) clearStyles(node, nodeStyles);
      if (sheen) clearStyles(sheen, sheenStyles);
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
