"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

const cells = Array.from({ length: 12 }, (_, index) => ({
  x: index % 6,
  y: Math.floor(index / 6),
}));

const initialActive = new Set(["1,0", "4,0", "3,1"]);

/**
 * A decorative rebuild of the earlier portfolio's interactive grid. It shows
 * the kind of interaction the old site used; it is not a data grid and makes
 * no claim about the build.
 */
export function GridSandbox() {
  const [active, setActive] = useState<ReadonlySet<string>>(initialActive);
  const [last, setLast] = useState("1,0");

  const toggle = (cell: string) => {
    setActive((current) => {
      const next = new Set(current);
      if (next.has(cell)) next.delete(cell);
      else next.add(cell);
      return next;
    });
    setLast(cell);
  };

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border bg-background p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
          Interactive grid
        </span>
        <span
          aria-live="polite"
          className="font-mono text-[0.75rem] text-link tabular-nums"
        >
          x {last.split(",")[0]} · y {last.split(",")[1]}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6">
        {cells.map(({ x, y }) => {
          const cell = `${x},${y}`;
          const on = active.has(cell);

          return (
            <button
              key={cell}
              type="button"
              aria-pressed={on}
              aria-label={`Grid cell ${x}, ${y}`}
              onClick={() => toggle(cell)}
              className={cn(
                "h-11 rounded border transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                on
                  ? "border-link bg-accent"
                  : "border-border bg-card hover:border-link",
              )}
            />
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5 font-mono text-[0.6875rem] text-muted-foreground">
        <span>Scroll-based reveals</span>
        <span className="text-success">Cross-browser fixes</span>
      </div>
      <p className="font-sans text-[0.75rem] leading-relaxed text-muted-foreground">
        Illustrative interaction, not a data grid.
      </p>
    </div>
  );
}
