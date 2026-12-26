"use client";

import { useState } from "react";

import { getStatusTone, type StatusTone } from "@/lib/status";

/**
 * The availability lamp in the home cover header.
 *
 * The pulse is decorative: the label carries the meaning, the lamp is
 * `aria-hidden`, and `motion-safe` keeps it still when reduced motion is set.
 * A focus-revealed toggle gives keyboard users a way to stop the loop without
 * adding a permanent control to the cover (WCAG 2.2.2).
 */
export function StatusLamp({
  label,
  tone,
  visible,
}: {
  label: string;
  tone: StatusTone;
  visible: boolean;
}) {
  const [paused, setPaused] = useState(false);

  if (!visible || label.trim() === "") return null;

  const option = getStatusTone(tone);

  return (
    <span className="flex w-full items-start gap-2.5 text-foreground sm:w-auto">
      <span
        aria-hidden="true"
        className="relative mt-[3px] flex size-3 shrink-0 items-center justify-center"
      >
        <span
          className={`absolute inset-0 rounded-full border ${option.ring}`}
        />
        <span
          className={`absolute inset-0 rounded-full border ${option.pulse} opacity-0 motion-safe:animate-signal`}
          style={paused ? { animationPlayState: "paused" } : undefined}
        />
        <span className={`relative size-1.5 rounded-full ${option.dot}`} />
      </span>
      {label}
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        className="sr-only motion-reduce:hidden focus:not-sr-only focus:inline-flex focus:min-h-7 focus:items-center focus:rounded-sm focus:px-1.5 focus:font-mono focus:text-[0.6875rem] focus:tracking-[0.12em] focus:text-muted-foreground focus:uppercase focus:ring-2 focus:ring-ring"
      >
        {paused ? "Resume pulse" : "Pause pulse"}
      </button>
    </span>
  );
}
