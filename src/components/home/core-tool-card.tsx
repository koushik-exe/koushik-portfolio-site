import type { CSSProperties } from "react";

import { BentoCard } from "@/components/home/bento-card";
import { ToolGlyph } from "@/components/home/tool-visual";
import type { CoreToolVisual } from "@/lib/toolkit";

type CoreToolCardProps = {
  index: string;
  name: string;
  detail: string;
  visual: CoreToolVisual;
};

/**
 * One core tool as a flat instrument card: an index and category header, a
 * line drawing of the tool's job, then the published name and detail. The
 * accent is decoration only; every word comes from `PROFILE.md`.
 */
export function CoreToolCard({
  index,
  name,
  detail,
  visual,
}: CoreToolCardProps) {
  const style = { "--tool-accent": visual.accent } as CSSProperties;

  return (
    <div className="h-full" style={style}>
      <BentoCard className="tool-card group/tool relative h-full gap-4 overflow-hidden p-4 sm:p-5 lg:p-6">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-0.5 bg-[var(--tool-accent)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out group-hover/tool:opacity-100"
          style={{
            background:
              "radial-gradient(120% 90% at 100% 0%, color-mix(in oklab, var(--tool-accent) 10%, transparent), transparent 70%)",
          }}
        />

        <div className="relative flex items-center justify-between gap-3 border-b border-border pb-3">
          <span className="truncate font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase">
            {visual.category}
          </span>
          <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-link tabular-nums">
            {index}
          </span>
        </div>

        <div className="relative flex h-20 items-center justify-center sm:h-24">
          <ToolGlyph
            tool={visual.glyph}
            className="tool-card-glyph h-full w-full text-[var(--tool-accent)]"
          />
        </div>

        <div className="relative mt-auto">
          <h3 className="font-heading text-lg leading-tight font-semibold tracking-[-0.01em] text-foreground sm:text-[1.375rem]">
            {name}
          </h3>
          <p className="mt-1 font-mono text-[0.625rem] leading-snug text-muted-foreground">
            {detail}
          </p>
        </div>

        <span
          aria-hidden="true"
          className="absolute inset-x-4 bottom-0 h-px bg-[var(--tool-accent)] opacity-30"
        />
      </BentoCard>
    </div>
  );
}
