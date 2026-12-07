import { cn } from "cn";
import {
  GraduationCap,
  Layers,
  PhoneCall,
  Workflow,
  CircleDot,
} from "lucide-react";
import type { CSSProperties } from "react";

import { GlanceMotion } from "@/components/home/glance-motion";
import { homeCurrent, homeIdentity, homeProof } from "@/lib/home";
import type { HomeProofRail } from "@/lib/home";

/**
 * "At a glance", merged from the two approved Stitch screens.
 *
 * The plate is one editorial record, not four cards: a spine, an identity
 * ledger and a 2 × 2 proof grid inside a hairline frame. The base screen
 * supplies the 5/7 split, per-fact accents and the record stamp; the specimen
 * screen supplies the tick rail, numbering, annotations and crop marks.
 *
 * Every word traces to PROFILE.md lines 10, 27–28, 46, 48, 60–61 and 69–70.
 * The micro-diagrams restate their fact and are decorative, so they are
 * hidden from assistive tech. The plate is a Server Component; only the
 * entrance lives in `glance-motion.tsx`.
 */

const accents = [
  "var(--record-1)",
  "var(--record-2)",
  "var(--record-3)",
  "var(--record-4)",
] as const;

/** `organization` carries "· Karur (on-site)"; the glance row keeps the employer. */
const employer = homeCurrent.organization.split(" · ")[0];

const identityRows = [
  { label: `${homeCurrent.title} at ${employer}`, meta: "Role" },
  { label: homeIdentity.coverLine[2], meta: "Degree" },
  { label: homeIdentity.coverLine[1], meta: "Stack" },
] as const;

export function HeroLedger() {
  return (
    <section aria-labelledby="glance-heading" className="mt-8">
      <GlanceMotion>
        <div
          data-glance-plate
          className="relative overflow-hidden rounded-[1.125rem] border border-border bg-card"
        >
          <span
            aria-hidden="true"
            className="glance-grain pointer-events-none absolute inset-0"
          />
          <span
            aria-hidden="true"
            className="glance-light pointer-events-none absolute inset-0"
          />
          <span
            aria-hidden="true"
            data-glance-sheen
            className="glance-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[130%]"
          />

          <div className="relative flex">
            <Spine />

            <div className="relative min-w-0 flex-1 p-1.5 sm:p-2">
              <span
                aria-hidden="true"
                className="glance-tick-rail pointer-events-none absolute inset-x-5 top-0 z-10 h-1.5 opacity-50"
              />
              <div className="relative overflow-hidden rounded-[0.75rem] border border-border">
                <CornerMarks />

                <div className="grid lg:grid-cols-12">
                  <Identity />
                  <ProofGrid />
                </div>
              </div>
            </div>
          </div>
        </div>
      </GlanceMotion>
    </section>
  );
}

function Spine() {
  return (
    <div
      aria-hidden="true"
      className="flex w-6 shrink-0 flex-col items-center justify-between border-r border-border bg-muted/30 py-3 lg:w-7"
    >
      <span className="font-mono text-[0.5rem] leading-none tracking-[0.1em] text-muted-foreground tabular-nums">
        S01
      </span>
      <span className="rotate-180 font-mono text-[0.5rem] leading-none tracking-[0.26em] text-muted-foreground uppercase [writing-mode:vertical-rl]">
        Koushik C · Record
      </span>
      <span className="size-1.5 bg-link" />
    </div>
  );
}

function CornerMarks() {
  const marks = [
    "top-1 left-1 border-t border-l",
    "top-1 right-1 border-t border-r",
    "bottom-1 left-1 border-b border-l",
    "bottom-1 right-1 border-b border-r",
  ];

  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
      {marks.map((mark) => (
        <span
          key={mark}
          className={cn("absolute size-2 border-foreground/25", mark)}
        />
      ))}
    </span>
  );
}

function Identity() {
  return (
    <div className="relative flex flex-col border-b border-border p-4 sm:p-5 lg:col-span-5 lg:border-r lg:border-b-0 lg:p-6">
      <span
        aria-hidden="true"
        className="absolute top-7 left-3 h-8 w-2 rounded-tl-[2px] border-t-2 border-l-2 border-link/70"
      />

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="font-mono text-[0.625rem] leading-none tracking-[0.18em] text-link uppercase">
          01 / At a glance
        </p>
        <span className="border border-border px-1.5 py-1 font-mono text-[0.5rem] leading-none tracking-[0.14em] text-muted-foreground uppercase">
          Verified record
        </span>
      </div>

      <h2
        id="glance-heading"
        className="mt-4 font-heading text-[clamp(1.75rem,2.8vw,2.25rem)] leading-[1.05] font-semibold tracking-[-0.02em] text-foreground"
      >
        The short version.
      </h2>

      <dl className="mt-5 border-b border-border">
        {identityRows.map((row) => (
          <div
            key={row.meta}
            className="flex items-baseline justify-between gap-4 border-t border-border py-2"
          >
            <dt className="text-[0.875rem] leading-snug text-foreground">
              {row.label}
            </dt>
            <dd className="shrink-0 font-mono text-[0.5rem] leading-none tracking-[0.16em] text-muted-foreground uppercase">
              {row.meta}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-3 flex items-start gap-3 lg:mt-auto lg:pt-4">
        <span className="inline-flex shrink-0 items-center gap-1 rounded-[3px] border border-border bg-muted px-1.5 py-1 font-mono text-[0.5rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
          <CircleDot aria-hidden="true" className="size-2.5 text-link" />
          From the record
        </span>
        <p className="text-[0.75rem] leading-snug text-muted-foreground">
          Actual figures, not targets.
        </p>
      </div>
    </div>
  );
}

function ProofGrid() {
  return (
    <div className="lg:col-span-7">
      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-1.5 sm:px-5 lg:px-6">
        <p className="font-mono text-[0.5625rem] leading-none tracking-[0.18em] text-muted-foreground uppercase">
          Verified metrics
        </p>
        <p className="font-mono text-[0.5625rem] leading-none tracking-[0.14em] text-muted-foreground uppercase tabular-nums">
          04 facts
        </p>
      </div>

      <div className="relative">
        <ul className="grid grid-cols-2">
          {homeProof.map((fact, index) => (
            <FactCell key={fact.index} fact={fact} index={index} />
          ))}
        </ul>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 flex size-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-card"
        >
          <span className="absolute h-3 w-px bg-border" />
          <span className="absolute h-px w-3 bg-border" />
        </span>
      </div>
    </div>
  );
}

type Fact = (typeof homeProof)[number];

function FactCell({ fact, index }: { fact: Fact; index: number }) {
  const style = { "--cell-accent": accents[index] } as CSSProperties;

  return (
    <li
      data-glance-cell
      style={style}
      className={cn(
        "group/cell relative flex flex-col p-3 transition-colors duration-200 ease-out motion-reduce:transition-none sm:p-3.5",
        index % 2 === 0 && "border-r border-border",
        index < 2 && "border-b border-border"
      )}
    >
      <span
        aria-hidden="true"
        className="glance-accent-tint pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out group-hover/cell:opacity-100 motion-reduce:transition-none"
      />

      <div className="relative flex items-start justify-between gap-2">
        <span className="flex items-baseline gap-1.5 font-mono text-[0.5rem] leading-none tracking-[0.14em] uppercase">
          <span className="text-[var(--cell-accent)] tabular-nums">
            {fact.index}
          </span>
          <span className="text-muted-foreground">
            {"// "}
            {fact.category}
          </span>
        </span>

        <span className="flex items-center gap-1.5">
          <span className="hidden font-mono text-[0.5rem] leading-none tracking-[0.1em] text-muted-foreground uppercase sm:inline">
            <FactMeta rail={fact.rail} />
          </span>
          <FactIcon
            kind={fact.rail.kind}
            className="transition-transform duration-200 ease-out group-hover/cell:-translate-y-0.5 motion-reduce:transition-none"
          />
        </span>
      </div>

      <div className="relative mt-2 flex items-center gap-2">
        <span
          aria-hidden="true"
          data-glance-rule
          className="h-0.5 w-5 shrink-0 bg-[var(--cell-accent)]"
        />
        <p className="font-heading text-[clamp(1.625rem,4.4vw,2.375rem)] leading-none font-semibold tracking-[-0.03em] text-foreground tabular-nums transition-colors duration-200 ease-out group-hover/cell:text-[var(--cell-accent)] motion-reduce:transition-none">
          {fact.value}
        </p>
      </div>
      <p className="relative mt-1 max-w-[40ch] text-[0.75rem] leading-snug text-muted-foreground sm:text-[0.8125rem]">
        {fact.label}
      </p>

      <div data-glance-diagram className="relative mt-auto pt-2">
        <FactDiagram rail={fact.rail} />
      </div>
    </li>
  );
}

function FactMeta({ rail }: { rail: HomeProofRail }) {
  if (rail.kind === "services") {
    return `${rail.items.length} lines`;
  }

  if (rail.kind === "pipeline") return `${rail.start} → ${rail.end}`;
  if (rail.kind === "range") return "Daily";
  return `${rail.start}–${rail.end}`;
}

function FactIcon({
  kind,
  className,
}: {
  kind: HomeProofRail["kind"];
  className?: string;
}) {
  const Icon =
    kind === "pipeline"
      ? Workflow
      : kind === "range"
        ? PhoneCall
        : kind === "services"
          ? Layers
          : GraduationCap;

  return (
    <Icon
      aria-hidden="true"
      strokeWidth={1.5}
      className={cn(
        "size-3.5 shrink-0 text-[var(--cell-accent)]",
        className
      )}
    />
  );
}

function FactDiagram({ rail }: { rail: HomeProofRail }) {
  if (rail.kind === "pipeline") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-3 items-center justify-between"
      >
        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
        {Array.from({ length: rail.count }, (_, index) => (
          <span
            key={index}
            data-glance-node
            className={cn(
              "relative rounded-full",
              index === rail.count - 1
                ? "size-2.5 bg-[var(--cell-accent)]"
                : "size-2 border border-muted-foreground/60 bg-card"
            )}
          />
        ))}
      </div>
    );
  }

  if (rail.kind === "range") {
    return (
      <div aria-hidden="true" className="relative h-3">
        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
        <span
          data-glance-grow
          className="absolute inset-y-[3px] right-[6%] left-[8%] bg-[color-mix(in_oklab,var(--cell-accent)_24%,transparent)]"
        />
        <span className="absolute inset-y-0 left-[8%] w-px bg-[var(--cell-accent)]" />
        <span className="absolute inset-y-0 right-[6%] w-px bg-[var(--cell-accent)]" />
        {[25, 50, 75].map((position) => (
          <span
            key={position}
            className="absolute top-1/2 h-1.5 w-px -translate-y-1/2 bg-border"
            style={{ left: `${position}%` }}
          />
        ))}
      </div>
    );
  }

  if (rail.kind === "services") {
    return (
      <div aria-hidden="true">
        <div className="flex h-3 items-stretch gap-1">
          {rail.items.map((item, index) => (
            <span
              key={item}
              data-glance-grow
              className="flex-1"
              style={{
                backgroundColor: `color-mix(in oklab, var(--cell-accent) ${
                  30 + index * 18
                }%, transparent)`,
              }}
            />
          ))}
        </div>
        <div className="mt-1 hidden grid-cols-4 gap-1 sm:grid">
          {rail.items.map((item) => (
            <span
              key={item}
              className="text-center font-mono text-[0.4375rem] leading-none tracking-[0.08em] text-muted-foreground uppercase"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="relative h-3">
      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
      <span
        data-glance-grow
        className="absolute inset-y-[4px] left-0 w-[76.4%] bg-[color-mix(in_oklab,var(--cell-accent)_32%,transparent)]"
      />
      <span className="absolute top-1/2 left-[76.4%] h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-[var(--cell-accent)]" />
      {[0, 25, 50, 75, 100].map((position) => (
        <span
          key={position}
          className="absolute top-1/2 h-1 w-px -translate-y-1/2 bg-border"
          style={{ left: `${position}%` }}
        />
      ))}
    </div>
  );
}
