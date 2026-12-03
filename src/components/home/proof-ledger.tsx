import { cn } from "cn";

import { BentoCard, CardLabel } from "@/components/home/bento-card";
import { homeProof, type HomeProofRail } from "@/lib/home";

/**
 * The evidence rail under one fact. It restates the fact it sits under: a
 * pipeline of nodes, a range, a set of service lines or a degree span. The
 * geometry is decorative; every label is real text. There is deliberately no
 * chart, trend line or count-up (DESIGN 25.6).
 */
function Rail({ rail }: { rail: HomeProofRail }) {
  if (rail.kind === "range") {
    return (
      <div className="sm:min-h-12">
        <div aria-hidden="true" className="relative h-2">
          <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-muted-foreground" />
          <span className="absolute top-0 left-0 h-2 w-px bg-link" />
          <span className="absolute top-0 right-0 h-2 w-px bg-link" />
        </div>
        <RailLabels start={rail.start} end={rail.end} />
      </div>
    );
  }

  if (rail.kind === "services") {
    return (
      <div className="sm:min-h-12">
        <div aria-hidden="true" className="relative h-2">
          <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
          <div className="relative flex h-2 items-center justify-between">
            {rail.items.map((item) => (
              <span
                key={item}
                className="size-1.5 rounded-full border border-muted-foreground bg-card"
              />
            ))}
          </div>
        </div>
        <ul className="mt-2 grid grid-cols-1 gap-x-3 gap-y-1 font-mono text-[0.6875rem] leading-snug text-muted-foreground sm:grid-cols-2">
          {rail.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    );
  }

  const count = rail.kind === "pipeline" ? rail.count : 3;

  return (
    <div className="sm:min-h-12">
      <div aria-hidden="true" className="relative h-2">
        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
        <div className="relative flex h-2 items-center justify-between">
          {Array.from({ length: count }, (_, index) => (
            <span
              key={index}
              className={cn(
                "size-1.5 rounded-full border bg-card",
                index === count - 1
                  ? "border-link bg-link"
                  : "border-muted-foreground",
              )}
            />
          ))}
        </div>
      </div>
      <RailLabels start={rail.start} end={rail.end} />
    </div>
  );
}

function RailLabels({ start, end }: { start: string; end: string }) {
  return (
    <div className="mt-2 flex justify-between font-mono text-[0.6875rem] leading-none text-muted-foreground tabular-nums">
      <span>{start}</span>
      <span>{end}</span>
    </div>
  );
}

/**
 * Four real facts from the record, set as a ledger of record entries rather
 * than a plain row of numbers. Every figure is a single fact, not a series:
 * the rails are diagrams of the same fact, never a chart (DESIGN 25.6).
 */
export function ProofLedger() {
  return (
    <BentoCard className="gap-4">
      <CardLabel as="h2" index="02">
        At a glance
      </CardLabel>

      <div className="flex md:flex-1">
        <ul className="grid w-full grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border md:h-full lg:grid-cols-4">
          {homeProof.map((fact) => (
            <li
              key={fact.label}
              className="flex min-w-0 flex-col bg-card p-4 xl:p-5"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-[0.6875rem] leading-none text-link tabular-nums">
                  {fact.index}
                </span>
                <span className="font-mono text-[0.6875rem] leading-none tracking-[0.14em] text-muted-foreground uppercase">
                  {fact.category}
                </span>
              </div>

              <p className="mt-4 font-mono text-[1.25rem] leading-none font-medium tracking-[-0.04em] whitespace-nowrap text-foreground tabular-nums min-[360px]:text-[1.5rem] md:text-[1.5rem] lg:text-[2.25rem] xl:text-[2.5rem]">
                {fact.value}
              </p>

              <p className="mt-2 text-[0.75rem] leading-snug text-pretty text-muted-foreground">
                {fact.label}
              </p>

              <div className="pt-6 md:mt-auto">
                <Rail rail={fact.rail} />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span>From the record</span>
          <span aria-hidden="true">/</span>
          <span className="normal-case tracking-normal">
            Actual figures, not targets.
          </span>
        </p>
        <span className="hidden tabular-nums lg:inline">04 entries</span>
      </div>
    </BentoCard>
  );
}
