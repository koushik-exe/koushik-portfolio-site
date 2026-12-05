"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { Grainient } from "@/components/background/grainient";
import { grainientPresets } from "@/lib/background-presets";

/**
 * One fixed, decorative WebGL surface behind every public page.
 *
 * Layer order: `body` keeps its static CSS gradient as the no-JS / no-WebGL2
 * fallback; this canvas paints on top of it at `z-index: -10`; all content sits
 * above because `body` creates an isolated stacking context in `globals.css`.
 *
 * The wrapper is `pointer-events-none`, so links, text selection and focus all
 * pass through. The component's own listeners are passive and only wake the
 * animation; they never intercept an interaction.
 */
export function SiteBackground() {
  const { resolvedTheme } = useTheme();

  // next-themes writes `.dark` before hydration. Reading that class in the
  // initial state avoids a one-frame light palette on a dark system. The value
  // is never rendered as markup, so the server/client difference is invisible.
  const [initialDark] = useState(
    () =>
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark"),
  );
  const isDark = resolvedTheme ? resolvedTheme === "dark" : initialDark;

  // A drag trail on a touch screen fights scrolling and leaves a swirl behind
  // every tap, so interaction stays on fine pointers only.
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const preset = isDark ? grainientPresets.dark : grainientPresets.light;

  return (
    <div
      data-site-background=""
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      <Grainient {...preset} interactive={finePointer} />
    </div>
  );
}
