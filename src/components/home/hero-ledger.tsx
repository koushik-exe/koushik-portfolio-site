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
 * "At a glance", round-5 merge of two approved Stitch screens.
 *
 * The band is one record: a navy identity ledger on the left, carrying the
 * section's existing copy, and an evidence cluster on the right where the n8n
 * pipeline is the dominant card and the three remaining facts sit beneath it
 * as instrument cards. The navy block and the paper side share one frame, so
 * the section reads as a single plate rather than a card on the page.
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
          className="glance-plate relative overflow-hidden rounded-[1.125rem] border border-border"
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

          <div className="relative grid lg:grid-cols-[5fr_8fr]">
            <Identity />
            <ProofCluster />
          </div>
        </div>
      </GlanceMotion>
    </section>
  );
}

function Identity() {
  return (
    <div className="glance-ink relative flex flex-col border-b border-white/15 p-4 sm:p-5 lg:border-r lg:border-b-0 lg:p-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="font-mono text-[0.625rem] leading-none tracking-[0.18em] text-[#c2d4ff] uppercase">
          01 / At a glance
        </p>
        <span className="border border-white/25 px-1.5 py-1 font-mono text-[0.5rem] leading-none tracking-[0.14em] text-[#d8dbe0] uppercase">
          Verified record
        </span>
      </div>

      <h2
        id="glance-heading"
        className="mt-4 font-heading text-[clamp(1.75rem,2.8vw,2.25rem)] leading-[1.05] font-semibold tracking-[-0.02em] text-[#fbf8f1]"
      >
        The short version.
      </h2>

      <dl className="mt-5 border-b border-white/15">
        {identityRows.map((row) => (
          <div
            key={row.meta}
            className="flex items-baseline justify-between gap-4 border-t border-white/15 py-2"
          >
            <dt className="text-[0.875rem] leading-snug text-[#ecedef]">
              {row.label}
            </dt>
            <dd className="shrink-0 font-mono text-[0.5rem] leading-none tracking-[0.16em] text-[#a3a9b5] uppercase">
              {row.meta}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 flex items-start gap-3 lg:mt-auto lg:pt-6">
        <span className="inline-flex shrink-0 items-center gap-1 rounded-[3px] border border-white/25 px-1.5 py-1 font-mono text-[0.5rem] leading-none tracking-[0.12em] text-[#d8dbe0] uppercase">
          <CircleDot aria-hidden="true" className="size-2.5 text-[#9dbbff]" />
          From the record
        </span>
        <p className="text-[0.75rem] leading-snug text-[#c9ced8]">
          Actual figures, not targets.
        </p>
      </div>
    </div>
  );
}

function ProofCluster() {
  const [lead, ...rest] = homeProof;

  return (
    <div className="relative flex min-w-0 flex-col">
      <span
        aria-hidden="true"
        className="glance-tick-rail pointer-events-none absolute inset-x-5 top-0 z-10 h-1.5 opacity-40"
      />

      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-1.5 sm:px-5 lg:px-6">
        <p className="font-mono text-[0.5625rem] leading-none tracking-[0.18em] text-muted-foreground uppercase">
          Verified metrics
        </p>
        <p className="font-mono text-[0.5625rem] leading-none tracking-[0.14em] text-muted-foreground uppercase tabular-nums">
          04 facts
        </p>
      </div>

      <PipelineCell fact={lead} />

      <div className="relative flex-1">
        <ul className="grid h-full grid-cols-1 sm:grid-cols-3">
          {rest.map((fact, offset) => (
            <FactCell key={fact.index} fact={fact} index={offset + 1} />
          ))}
        </ul>

        {[1, 2].map((column) => (
          <span
            key={column}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 hidden -translate-x-1/2 -translate-y-1/2 sm:block"
            style={{ left: `${(column / 3) * 100}%` }}
          >
            <span className="absolute top-1/2 left-0 h-px w-2.5 -translate-y-1/2 bg-border" />
            <span className="absolute top-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-border" />
          </span>
        ))}
      </div>
    </div>
  );
}

type Fact = (typeof homeProof)[number];

function PipelineCell({ fact }: { fact: Fact }) {
  const style = { "--cell-accent": accents[0] } as CSSProperties;
  const rail = fact.rail.kind === "pipeline" ? fact.rail : null;

  return (
    <div
      data-glance-cell
      style={style}
      className="group/cell relative flex flex-col border-b border-border p-4 sm:p-5 lg:p-6"
    >
      <span
        aria-hidden="true"
        className="glance-accent-tint pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out group-hover/cell:opacity-100 motion-reduce:transition-none"
      />
      <span
        aria-hidden="true"
        data-glance-rule
        className="absolute inset-x-0 top-0 h-0.5 origin-left bg-[var(--cell-accent)]"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="flex items-center gap-1.5 font-mono text-[0.5625rem] leading-none tracking-[0.14em] uppercase">
          <FactIcon
            kind={fact.rail.kind}
            className="transition-transform duration-200 ease-out group-hover/cell:-translate-y-0.5 motion-reduce:transition-none"
          />
          <span className="glance-accent-ink tabular-nums">{fact.index}</span>
          <span className="text-muted-foreground">
            {"// "}
            {fact.category}
          </span>
        </span>

        {rail ? (
          <span className="font-mono text-[0.5625rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
            {rail.start} → {rail.end}
          </span>
        ) : null}
      </div>

      <div className="relative mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <p className="font-heading text-[clamp(2rem,4.5vw,2.75rem)] leading-none font-semibold tracking-[-0.03em] text-foreground tabular-nums transition-colors duration-200 ease-out group-hover/cell:text-[var(--cell-accent)] motion-reduce:transition-none">
          {fact.value}
        </p>
        <p className="text-[0.8125rem] leading-snug text-muted-foreground">
          {fact.label}
        </p>
      </div>

      {rail ? <PipelineDiagram rail={rail} /> : null}
    </div>
  );
}

function PipelineDiagram({
  rail,
}: {
  rail: Extract<HomeProofRail, { kind: "pipeline" }>;
}) {
  return (
    <div aria-hidden="true" className="relative mt-5">
      <span className="absolute inset-x-0 top-1.5 h-px bg-border" />

      <div className="relative flex items-start justify-between">
        {Array.from({ length: rail.count }, (_, index) => {
          const isEdge = index === 0 || index === rail.count - 1;
          const label =
            index === 0
              ? rail.start
              : index === rail.count - 1
                ? rail.end
                : String(index + 1).padStart(2, "0");

          return (
            <span
              key={label}
              className="flex flex-col items-center gap-2"
            >
              <span
                data-glance-node
                className={cn(
                  "size-3 rounded-full",
                  isEdge
                    ? "border-2 border-[var(--cell-accent)] bg-card"
                    : "border border-muted-foreground/60 bg-card"
                )}
              />
              <span
                className={cn(
                  "font-mono text-[0.4375rem] leading-none tracking-[0.1em] uppercase",
                  isEdge
                    ? "glance-accent-ink"
                    : "text-muted-foreground tabular-nums"
                )}
              >
                {label}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

function FactCell({ fact, index }: { fact: Fact; index: number }) {
  const style = { "--cell-accent": accents[index] } as CSSProperties;

  return (
    <li
      data-glance-cell
      style={style}
      className={cn(
        "group/cell relative flex flex-col border-b border-border p-3.5 last:border-b-0 sm:border-b-0 sm:p-4",
        index > 1 && "sm:border-l"
      )}
    >
      <span
        aria-hidden="true"
        className="glance-accent-tint pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out group-hover/cell:opacity-100 motion-reduce:transition-none"
      />

      <div className="relative flex items-start justify-between gap-2">
        <span className="flex items-baseline gap-1.5 font-mono text-[0.5rem] leading-none tracking-[0.14em] uppercase">
          <span className="glance-accent-ink tabular-nums">{fact.index}</span>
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
        <p className="font-heading text-[clamp(1.5rem,3.6vw,2rem)] leading-none font-semibold tracking-[-0.03em] text-foreground tabular-nums transition-colors duration-200 ease-out group-hover/cell:text-[var(--cell-accent)] motion-reduce:transition-none">
          {fact.value}
        </p>
      </div>
      <p className="relative mt-1 max-w-[40ch] text-[0.75rem] leading-snug text-muted-foreground">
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
        <div className="mt-1 grid grid-cols-4 gap-1">
          {rail.items.map((item) => (
            <span
              key={item}
              className="text-center font-mono text-[0.5rem] leading-none tracking-[0.06em] text-muted-foreground uppercase"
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
