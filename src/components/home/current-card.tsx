import { ArrowRight, RotateCcw } from "lucide-react";
import Link from "next/link";

import { BentoCard, CardLabel } from "@/components/home/bento-card";
import { QualityLoop } from "@/components/home/quality-loop";
import { homeCurrent } from "@/lib/home";

/**
 * What the work is right now. The three duties are condensed from PROFILE.md
 * lines 37–42; the category labels and the loop are derived summaries of the
 * same duties. The tenure rail is the shared date range from `profile.ts`.
 */
export function CurrentCard() {
  const hasTenure = homeCurrent.end !== "";

  return (
    <BentoCard className="gap-5">
      <CardLabel as="h2" index="01">
        {homeCurrent.label}
      </CardLabel>

      <div>
        {hasTenure ? (
          <>
            <p className="sr-only">{homeCurrent.dateRange}</p>
            <p
              aria-hidden="true"
              className="flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.14em] uppercase"
            >
              <span className="shrink-0 text-muted-foreground">
                {homeCurrent.start}
              </span>
              <span className="h-px flex-1 bg-border" />
              <span className="inline-flex shrink-0 items-center gap-1.5 text-foreground">
                <span className="relative flex size-2.5 items-center justify-center">
                  <span className="absolute inset-0 rounded-full border border-success/40" />
                  <span className="relative size-1.5 rounded-full bg-success" />
                </span>
                {homeCurrent.end}
              </span>
            </p>
          </>
        ) : (
          <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
            {homeCurrent.dateRange}
          </p>
        )}

        <h3 className="mt-4 font-heading text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.015em] text-balance text-foreground">
          {homeCurrent.title}
        </h3>
        <p className="mt-1.5 text-[0.8125rem] leading-snug text-muted-foreground">
          {homeCurrent.organization}
        </p>
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-4 border-b border-border pb-2.5">
          <h4
            id="current-work-heading"
            className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase"
          >
            The work
          </h4>
          <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground tabular-nums">
            {String(homeCurrent.duties.length).padStart(2, "0")}
          </span>
        </div>

        <ol aria-labelledby="current-work-heading">
          {homeCurrent.duties.map((duty, index) => (
            <li
              key={duty}
              className="grid grid-cols-[1.5rem_1fr] gap-3 border-b border-border py-2.5 last:border-b-0"
            >
              <span className="pt-px font-mono text-[0.6875rem] leading-4 text-link tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="font-mono text-[0.6875rem] leading-4 tracking-[0.14em] text-muted-foreground uppercase">
                  {homeCurrent.dutyLabels[index]}
                </p>
                <p className="mt-1 text-[0.8125rem] leading-snug text-pretty text-foreground">
                  {duty}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-4">
          <h4
            id="current-loop-heading"
            className="flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase"
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            Quality loop
          </h4>
          <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
            {String(homeCurrent.loop.length).padStart(2, "0")} steps
          </span>
        </div>

        <QualityLoop
          stages={homeCurrent.loop}
          labelledBy="current-loop-heading"
        />
      </div>

      <Link
        href="/experience"
        className="group mt-auto flex min-h-11 items-center justify-between gap-4 border-t border-border pt-4 text-sm font-medium text-foreground transition-colors duration-150 ease-out hover:text-link"
      >
        Experience
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
        />
      </Link>
    </BentoCard>
  );
}
