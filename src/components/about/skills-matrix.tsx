"use client";

import {
  BarChart3,
  ClipboardCheck,
  Database,
  FileCode2,
  Lightbulb,
  ListFilter,
  MessagesSquare,
  Sheet,
  Sparkles,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

import { AboutSectionHeader } from "@/components/about/section-header";
import { cn } from "cn";
import { skillGroups, type SkillGroup, type SkillItem } from "@/lib/skills";

type SkillFilter = "all" | "core" | "data-code" | "automation-tools" | "soft";

type GroupMeta = {
  group: SkillGroup;
  index: string;
  icon: LucideIcon;
  accent: string;
  note: string;
  filter: Exclude<SkillFilter, "all" | "core">;
  layout: "rows" | "chips";
};

type CoreMeta = {
  item: SkillItem;
  label: string;
  body: string;
  accent: string;
  icon: LucideIcon;
  figure: {
    index: string;
    label: string;
    kind: "query" | "script" | "lattice";
  };
};

function group(label: string): SkillGroup {
  const found = skillGroups.find((item) => item.label === label);
  if (!found) throw new Error(`Unknown skill group: ${label}`);
  return found;
}

function item(groupLabel: string, name: string): SkillItem {
  const found = group(groupLabel).items.find((entry) => entry.name === name);
  if (!found) throw new Error(`Unknown skill: ${name}`);
  return found;
}

/**
 * Presentation metadata for the six groups shown on About. Languages live in
 * Education, so they are not repeated here. Every note is the approved short
 * paraphrase already used by this section; nothing new is claimed.
 */
const groups: readonly GroupMeta[] = [
  {
    group: group("Databases and querying"),
    index: "01",
    icon: Database,
    accent: "var(--record-1)",
    note: "Querying and structuring the raw material of an analysis.",
    filter: "data-code",
    layout: "rows",
  },
  {
    group: group("Programming"),
    index: "02",
    icon: FileCode2,
    accent: "var(--record-3)",
    note: "Scripts that remove repeated manual work.",
    filter: "data-code",
    layout: "rows",
  },
  {
    group: group("Data and spreadsheets"),
    index: "03",
    icon: Sheet,
    accent: "var(--record-2)",
    note: "Cleaning, checking and presenting the numbers.",
    filter: "data-code",
    layout: "rows",
  },
  {
    group: group("Analytics and automation"),
    index: "04",
    icon: Workflow,
    accent: "var(--record-1)",
    note: "Business framing plus local automation.",
    filter: "automation-tools",
    layout: "rows",
  },
  {
    group: group("Tools"),
    index: "05",
    icon: Wrench,
    accent: "var(--record-4)",
    note: "Documents and decks that carry the finding.",
    filter: "automation-tools",
    layout: "chips",
  },
  {
    group: group("Soft skills"),
    index: "06",
    icon: MessagesSquare,
    accent: "var(--record-3)",
    note: "How the work gets agreed, checked and delivered.",
    filter: "soft",
    layout: "chips",
  },
];

const core: readonly CoreMeta[] = [
  {
    item: item("Databases and querying", "SQL"),
    label: "Querying",
    body: groups[0].note,
    accent: "var(--record-1)",
    icon: Database,
    figure: { index: "Fig. 01", label: "Query path", kind: "query" },
  },
  {
    item: item("Programming", "Python"),
    label: "Programming",
    body: item("Programming", "Python").detail ?? "",
    accent: "var(--record-3)",
    icon: FileCode2,
    figure: { index: "Fig. 02", label: "File pipeline", kind: "script" },
  },
  {
    item: item("Data and spreadsheets", "Microsoft Excel"),
    label: "Spreadsheets",
    body: groups[2].note,
    accent: "var(--record-2)",
    icon: Sheet,
    figure: { index: "Fig. 03", label: "Sheet lattice", kind: "lattice" },
  },
];

const filters: readonly { id: SkillFilter; label: string }[] = [
  { id: "all", label: "All skills" },
  { id: "core", label: "Analyst core" },
  { id: "data-code", label: "Data & code" },
  { id: "automation-tools", label: "Automation & tools" },
  { id: "soft", label: "Soft skills" },
];

/**
 * The method is a description of the route from raw data to a decision, not a
 * claim that every tool is used at every stage. The one-line notes name the
 * kind of work at each step, so the strip never pretends to be measured data.
 */
const stages = [
  { label: "Raw data", note: "Inputs", icon: Database },
  { label: "Clean", note: "Preparation", icon: Sparkles },
  { label: "Analyse", note: "Analysis", icon: BarChart3 },
  { label: "Business insight", note: "Communication", icon: Lightbulb },
] as const;

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function SummaryTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-card px-3.5 py-2">
      <p className="font-mono text-[0.625rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
        {label}
      </p>
      <p className="mt-1.5 font-heading text-lg leading-none font-semibold tabular-nums text-foreground">
        {value}
      </p>
    </div>
  );
}

function MethodStrip() {
  return (
    <div className="mt-8 border-y border-border py-4 lg:mt-10">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-6">
        <p className="shrink-0 font-mono text-[0.6875rem] leading-none tracking-[0.16em] text-muted-foreground uppercase lg:pt-3">
          Method
        </p>
        <ol className="grid flex-1 gap-2 sm:grid-cols-2 lg:flex lg:items-stretch">
          {stages.map((stage, index) => (
            <li key={stage.label} className="flex flex-1 items-stretch gap-2">
              <div className="flex flex-1 items-center gap-3 rounded-lg border border-border bg-card/70 px-3.5 py-3">
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted/50 text-link"
                >
                  <stage.icon className="size-4" strokeWidth={1.6} />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[0.625rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
                    Stage {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-1 text-[0.8125rem] leading-snug font-medium text-foreground">
                    {stage.label}
                  </p>
                  <p className="mt-0.5 font-mono text-[0.625rem] leading-none tracking-[0.08em] text-muted-foreground uppercase">
                    {stage.note}
                  </p>
                </div>
              </div>
              {index < stages.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="hidden items-center text-muted-foreground/60 lg:flex"
                >
                  →
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function PlateNode({
  children,
  accent,
  active = false,
}: {
  children: string;
  accent: string;
  active?: boolean;
}) {
  return (
    <span
      className="rounded border px-2 py-1.5 font-mono text-[0.625rem] leading-none whitespace-nowrap"
      style={
        active
          ? {
              borderColor: accent,
              color: accent,
              backgroundColor: `color-mix(in oklab, ${accent} 12%, var(--card))`,
            }
          : {
              borderColor: "var(--border)",
              color: "var(--foreground)",
              backgroundColor: "var(--card)",
            }
      }
    >
      {children}
    </span>
  );
}

function CorePlate({
  figure,
  accent,
}: {
  figure: CoreMeta["figure"];
  accent: string;
}) {
  return (
    <figure className="mt-auto border-t border-border/60 pt-3">
      <figcaption className="flex items-baseline justify-between gap-3 font-mono text-[0.625rem] leading-none tracking-[0.12em] uppercase">
        <span className="text-muted-foreground">
          {figure.index} / {figure.label}
        </span>
        <span className="text-muted-foreground">Illustrative</span>
      </figcaption>

      <div
        aria-hidden="true"
        className="mt-3 rounded-lg border border-border/80 bg-muted/40 px-3 py-3"
      >
        {figure.kind === "query" ? (
          <div className="flex items-center justify-between gap-1">
            <PlateNode accent={accent}>Tables</PlateNode>
            <span className="text-[0.625rem] text-muted-foreground">→</span>
            <PlateNode accent={accent}>Join</PlateNode>
            <span className="text-[0.625rem] text-muted-foreground">→</span>
            <PlateNode accent={accent} active>
              Result
            </PlateNode>
          </div>
        ) : null}

        {figure.kind === "script" ? (
          <div className="flex items-center justify-between gap-1">
            <PlateNode accent={accent}>Files</PlateNode>
            <span className="text-[0.625rem] text-muted-foreground">→</span>
            <PlateNode accent={accent}>Script</PlateNode>
            <span className="text-[0.625rem] text-muted-foreground">→</span>
            <PlateNode accent={accent} active>
              Clean
            </PlateNode>
          </div>
        ) : null}

        {figure.kind === "lattice" ? (
          <div className="grid grid-cols-4 gap-1">
            {Array.from({ length: 8 }).map((_, cell) => (
              <span
                key={cell}
                className="h-2.5 rounded-[2px] border"
                style={
                  cell === 5
                    ? {
                        borderColor: accent,
                        backgroundColor: `color-mix(in oklab, ${accent} 22%, var(--card))`,
                      }
                    : {
                        borderColor: "var(--border)",
                        backgroundColor: "var(--card)",
                      }
                }
              />
            ))}
          </div>
        ) : null}
      </div>
    </figure>
  );
}

function CoreCard({ meta }: { meta: CoreMeta }) {
  return (
    <article className="about-bento-card flex h-full flex-col p-5 transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-18px_rgb(0_0_0/0.24)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p
              className="font-mono text-[0.6875rem] leading-none tracking-[0.12em] uppercase"
              style={{ color: meta.accent }}
            >
              {meta.label}
            </p>
            {meta.item.detail === "advanced" ? (
              <span className="inline-flex items-center rounded-full border border-[color-mix(in_oklab,var(--record-2)_38%,var(--border))] bg-[color-mix(in_oklab,var(--record-2)_12%,var(--card))] px-2 py-0.5 font-mono text-[0.625rem] leading-none tracking-[0.08em] text-foreground uppercase">
                Advanced
              </span>
            ) : null}
          </div>
          <h3 className="mt-1 font-heading text-2xl leading-tight font-semibold tracking-[-0.01em] text-foreground">
            {meta.item.name}
          </h3>
        </div>
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-lg border"
          style={{
            color: meta.accent,
            borderColor: `color-mix(in oklab, ${meta.accent} 28%, var(--border))`,
            backgroundColor: `color-mix(in oklab, ${meta.accent} 9%, var(--card))`,
          }}
        >
          <meta.icon className="size-4" strokeWidth={1.6} />
        </span>
      </div>

      <p className="mt-3 text-[0.8125rem] leading-relaxed text-pretty text-muted-foreground">
        {meta.body}
      </p>

      <CorePlate figure={meta.figure} accent={meta.accent} />
    </article>
  );
}

function GroupCard({ meta }: { meta: GroupMeta }) {
  return (
    <article className="about-bento-card flex h-full flex-col p-5 transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-18px_rgb(0_0_0/0.24)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-6">
      <div className="flex items-center justify-between gap-3 border-b border-border/70 pb-3">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full"
            style={{ backgroundColor: meta.accent }}
          />
          <h3 className="min-w-0 font-mono text-[0.6875rem] leading-none font-medium tracking-[0.12em] text-foreground uppercase">
            {meta.group.label}
          </h3>
        </div>
        <span className="shrink-0 font-mono text-[0.625rem] leading-none tracking-[0.08em] text-muted-foreground uppercase tabular-nums">
          Group {meta.index}
        </span>
      </div>

      {meta.layout === "rows" ? (
        <ul className="mt-1 flex flex-1 flex-col divide-y divide-border/60">
          {meta.group.items.map((entry) => (
            <li
              key={entry.name}
              className="flex items-baseline justify-between gap-3 py-2.5"
            >
              <span className="text-[0.9375rem] leading-snug font-medium text-foreground">
                {entry.name}
              </span>
              {entry.detail ? (
                entry.detail === "advanced" ? (
                  <span className="shrink-0 rounded-full border border-[color-mix(in_oklab,var(--record-2)_38%,var(--border))] bg-[color-mix(in_oklab,var(--record-2)_12%,var(--card))] px-2 py-0.5 font-mono text-[0.625rem] leading-none tracking-[0.08em] text-foreground uppercase">
                    Advanced
                  </span>
                ) : (
                  <span className="max-w-[58%] text-right text-[0.75rem] leading-snug text-muted-foreground">
                    {entry.detail}
                  </span>
                )
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-3 flex flex-1 flex-wrap content-start gap-2">
          {meta.group.items.map((entry) => (
            <li
              key={entry.name}
              className="inline-flex items-center rounded-lg border border-border bg-muted/40 px-2.5 py-1 text-[0.8125rem] leading-snug text-foreground"
            >
              {entry.name}
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 border-t border-border/60 pt-3 text-[0.75rem] leading-snug text-muted-foreground">
        {meta.note}
      </p>
    </article>
  );
}

export function SkillsMatrix() {
  const [filter, setFilter] = useState<SkillFilter>("all");

  const showCore = filter === "all" || filter === "core";
  const visibleGroups =
    filter === "all" || filter === "core"
      ? filter === "all"
        ? groups
        : []
      : groups.filter((entry) => entry.filter === filter);

  const status =
    filter === "all"
      ? `Showing the analyst core and all ${groups.length} skill groups.`
      : filter === "core"
        ? "Showing the analyst core."
        : `Showing ${visibleGroups.length} of ${groups.length} skill groups.`;

  return (
    <section
      aria-labelledby="about-skills-heading"
      className="border-t border-border py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        <AboutSectionHeader
          id="about-skills-heading"
          index="02"
          label="Skills"
          title="A working toolkit"
          intro="The analyst core comes first: SQL, Python and Excel. Around it sit the automation tools and the communication habits that let the analysis reach a decision."
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <SummaryTile
              label="Core instruments"
              value={String(core.length).padStart(2, "0")}
            />
            <SummaryTile
              label="Skill groups"
              value={String(groups.length).padStart(2, "0")}
            />
          </div>
        </AboutSectionHeader>

        <MethodStrip />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 lg:mt-10">
          <div className="flex items-center gap-2 font-mono text-[0.6875rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
            <ListFilter aria-hidden="true" className="size-4 text-link" />
            Filter skills
          </div>
          <div
            role="group"
            aria-label="Filter skill groups"
            className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-border bg-muted/60 p-1"
          >
            {filters.map((entry) => {
              const active = entry.id === filter;
              return (
                <button
                  key={entry.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(entry.id)}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-lg px-3 font-mono text-[0.6875rem] leading-none tracking-[0.04em] transition-colors duration-150 ease-out",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-background/60 hover:text-foreground",
                    focusRing,
                  )}
                >
                  {entry.label}
                </button>
              );
            })}
          </div>
        </div>

        <p role="status" className="sr-only">
          {status}
        </p>

        {showCore ? (
          <section aria-label="Analyst core" className="mt-6 lg:mt-8">
            <div className="flex items-baseline justify-between gap-3 border-b border-border pb-2">
              <p className="font-mono text-[0.6875rem] leading-none tracking-[0.12em] text-link uppercase">
                Analyst core
              </p>
              <p className="font-mono text-[0.625rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
                Primary instruments
              </p>
            </div>
            <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {core.map((entry) => (
                <li key={entry.item.name} className="flex">
                  <CoreCard meta={entry} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {visibleGroups.length > 0 ? (
          <section aria-label="Skill groups" className="mt-8">
            <div className="flex items-baseline justify-between gap-3 border-b border-border pb-2">
              <p className="font-mono text-[0.6875rem] leading-none tracking-[0.12em] text-link uppercase">
                Skill groups
              </p>
              <p className="font-mono text-[0.625rem] leading-none tracking-[0.12em] text-muted-foreground uppercase tabular-nums">
                {filter === "all"
                  ? "Groups 01–06"
                  : visibleGroups.map((entry) => entry.index).join(" · ")}
              </p>
            </div>
            <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {visibleGroups.map((entry) => (
                <li key={entry.group.label} className="flex">
                  <GroupCard meta={entry} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <footer className="mt-8 border-t border-border pt-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-6">
            <p className="flex shrink-0 items-center gap-2 font-mono text-[0.6875rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
              <ClipboardCheck
                aria-hidden="true"
                className="size-3.5 text-link"
              />
              Inventory note
            </p>
            <p className="max-w-[62ch] text-[0.8125rem] leading-relaxed text-pretty text-muted-foreground">
              Every skill listed here comes from the same inventory used across
              the site; nothing is rated beyond what the work demonstrates.
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
