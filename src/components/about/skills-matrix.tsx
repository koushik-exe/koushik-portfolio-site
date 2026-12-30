"use client";

import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Database,
  FileCode2,
  Lightbulb,
  ListFilter,
  MessagesSquare,
  PackageOpen,
  RotateCcw,
  Route,
  Sheet,
  Sparkles,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

import { AnimatedContent } from "@/components/motion/animated-content";
import { cn } from "cn";
import { skillGroups, type SkillGroup, type SkillItem } from "@/lib/skills";

type SkillFilter = "all" | "core" | "data-code" | "automation-tools" | "soft";
type StageId = "raw" | "clean" | "analyse" | "insight";

type Stage = {
  id: StageId;
  step: string;
  badge: string;
  label: string;
  short: string;
  title: string;
  description: string;
  tools: readonly string[];
  gate: string;
  artifact: string;
  icon: LucideIcon;
};

type GroupMeta = {
  group: SkillGroup;
  index: string;
  icon: LucideIcon;
  filter: Exclude<SkillFilter, "all" | "core">;
  layout: "rows" | "chips";
  /** Stages this group contributes to. Presentation only, never a rating. */
  stages: readonly StageId[];
};

type CoreMeta = {
  item: SkillItem;
  label: string;
  body: string;
  icon: LucideIcon;
  stages: readonly StageId[];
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
 * The route from raw data to a decision. This is a description of the method,
 * not a claim that every tool is used at every stage and not a measurement.
 * The tools named at each stage all appear in PROFILE.md.
 */
const stages: readonly Stage[] = [
  {
    id: "raw",
    step: "01",
    badge: "Stage 01",
    label: "Raw data",
    short: "Ingest tables, CSVs & logs",
    title: "Raw data — ingest & extract",
    description:
      "Collecting the source records — relational tables, spreadsheet exports and log files — into one working set before anything is changed.",
    tools: ["SQL", "PostgreSQL", "Python"],
    gate: "Null & duplicate audit",
    artifact: "Raw tables & logs",
    icon: Database,
  },
  {
    id: "clean",
    step: "02",
    badge: "Stage 02",
    label: "Clean",
    short: "Deduplicate & normalize",
    title: "Clean — standardize & validate",
    description:
      "Parsing messy exports, resolving missing values and enforcing a consistent schema, so the analysis starts from a dataset that can be trusted.",
    tools: ["Python", "Microsoft Excel", "Google Sheets", "Data cleaning", "n8n"],
    gate: "Type & format normalization",
    artifact: "Validated dataset",
    icon: Sparkles,
  },
  {
    id: "analyse",
    step: "03",
    badge: "Stage 03",
    label: "Analyse",
    short: "Query, model & aggregate",
    title: "Analyse — query & summarize",
    description:
      "Querying and summarizing the cleaned data to find trends, compare groups and locate the bottlenecks that matter to the business.",
    tools: [
      "SQL",
      "PostgreSQL",
      "Python",
      "Microsoft Excel",
      "Data analysis",
      "Business analytics",
    ],
    gate: "Trend & anomaly check",
    artifact: "Metrics & cohorts",
    icon: BarChart3,
  },
  {
    id: "insight",
    step: "04",
    badge: "Stage 04",
    label: "Business insight",
    short: "Synthesize for decisions",
    title: "Business insight — decision synthesis",
    description:
      "Turning the findings into a plain-language summary and a short deck, so a stakeholder can act on the numbers with confidence.",
    tools: [
      "Microsoft Excel",
      "MS PowerPoint",
      "MS Word",
      "Canva",
      "Ollama",
      "Communication",
    ],
    gate: "Decision-ready clarity",
    artifact: "Executive summary",
    icon: Lightbulb,
  },
];

/**
 * Presentation metadata for the six groups shown on About. Languages live in
 * Education, so they are not repeated here. The descriptions are short
 * paraphrases of published facts; nothing new is claimed.
 */
const groups: readonly GroupMeta[] = [
  {
    group: group("Databases and querying"),
    index: "01",
    icon: Database,
    filter: "data-code",
    layout: "rows",
    stages: ["raw", "analyse"],
  },
  {
    group: group("Programming"),
    index: "02",
    icon: FileCode2,
    filter: "data-code",
    layout: "rows",
    stages: ["raw", "clean", "analyse"],
  },
  {
    group: group("Data and spreadsheets"),
    index: "03",
    icon: Sheet,
    filter: "data-code",
    layout: "rows",
    stages: ["clean", "analyse"],
  },
  {
    group: group("Analytics and automation"),
    index: "04",
    icon: Workflow,
    filter: "automation-tools",
    layout: "rows",
    stages: ["clean", "analyse", "insight"],
  },
  {
    group: group("Tools"),
    index: "05",
    icon: Wrench,
    filter: "automation-tools",
    layout: "chips",
    stages: ["insight"],
  },
  {
    group: group("Soft skills"),
    index: "06",
    icon: MessagesSquare,
    filter: "soft",
    layout: "chips",
    stages: ["insight"],
  },
];

const core: readonly CoreMeta[] = [
  {
    item: item("Databases and querying", "SQL"),
    label: "Querying",
    body: "Pulling and summarizing records from relational tables, then shaping the result into a view the next step can use.",
    icon: Database,
    stages: ["raw", "clean", "analyse"],
    figure: { index: "Fig. 01", label: "Query path", kind: "query" },
  },
  {
    item: item("Programming", "Python"),
    label: "Programming",
    body: "Automating repetitive file handling, parsing messy exports and running repeatable cleaning scripts before the analysis.",
    icon: FileCode2,
    stages: ["raw", "clean", "analyse"],
    figure: { index: "Fig. 02", label: "Script flow", kind: "script" },
  },
  {
    item: item("Data and spreadsheets", "Microsoft Excel"),
    label: "Spreadsheets",
    body: "Building structured models and summary tables in Excel for quick stakeholder review.",
    icon: Sheet,
    stages: ["clean", "analyse", "insight"],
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

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function SummaryTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-muted/50 px-4 py-2.5 text-center">
      <p className="font-mono text-[0.625rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
        {label}
      </p>
      <p className="mt-1.5 font-heading text-lg leading-none font-semibold tabular-nums text-foreground">
        {value}
      </p>
    </div>
  );
}

function PlateNode({
  children,
  accent,
  active = false,
}: {
  children: string;
  accent?: boolean;
  active?: boolean;
}) {
  return (
    <span
      className={cn(
        "rounded border px-2 py-1.5 font-mono text-[0.625rem] leading-none whitespace-nowrap",
        active
          ? "border-transparent bg-primary text-primary-foreground"
          : accent
            ? "border-[color-mix(in_oklab,var(--record-1)_42%,var(--border))] bg-card text-foreground"
            : "border-border bg-card text-foreground",
      )}
    >
      {children}
    </span>
  );
}

function CorePlate({ figure }: { figure: CoreMeta["figure"] }) {
  return (
    <figure className="mt-4 rounded-xl border border-border bg-muted/40 p-3.5">
      <figcaption className="mb-2.5 flex items-baseline justify-between gap-3 font-mono text-[0.625rem] leading-none tracking-[0.12em] uppercase">
        <span className="text-muted-foreground">
          {figure.index} / {figure.label}
        </span>
        <span className="text-muted-foreground">Illustrative</span>
      </figcaption>

      <div aria-hidden="true">
        {figure.kind === "query" ? (
          <div className="flex items-center justify-between gap-1">
            <PlateNode accent>Tables</PlateNode>
            <span className="text-[0.625rem] text-link">→</span>
            <PlateNode accent>Join / CTE</PlateNode>
            <span className="text-[0.625rem] text-link">→</span>
            <PlateNode active>Aggregate</PlateNode>
          </div>
        ) : null}

        {figure.kind === "script" ? (
          <div className="flex items-center justify-between gap-1">
            <PlateNode>Files</PlateNode>
            <span className="text-[0.625rem] text-link">→</span>
            <PlateNode accent>Script</PlateNode>
            <span className="text-[0.625rem] text-link">→</span>
            <PlateNode active>Cleaned</PlateNode>
          </div>
        ) : null}

        {figure.kind === "lattice" ? (
          <div className="grid grid-cols-4 gap-1">
            {Array.from({ length: 8 }).map((_, cell) => (
              <span
                key={cell}
                className={cn(
                  "h-3 rounded-[2px] border",
                  cell === 5
                    ? "border-[color-mix(in_oklab,var(--record-1)_60%,var(--border))] bg-[color-mix(in_oklab,var(--record-1)_18%,var(--card))]"
                    : "border-border bg-card",
                )}
              />
            ))}
          </div>
        ) : null}
      </div>
    </figure>
  );
}

function CoreCard({
  meta,
  activeStage,
}: {
  meta: CoreMeta;
  activeStage: StageId | null;
}) {
  const matched = activeStage !== null && meta.stages.includes(activeStage);

  return (
    <article
      className={cn(
        "about-bento-card flex h-full w-full flex-col p-5 transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-18px_rgb(0_0_0/0.24)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:min-h-[17.75rem] md:p-6",
        matched && "skills-stage-match",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono text-[0.6875rem] leading-none tracking-[0.12em] text-link uppercase">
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
          <p className="mt-1 min-h-4 font-mono text-[0.625rem] leading-none tracking-[0.08em] text-link uppercase">
            {matched ? "In this stage" : ""}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[color-mix(in_oklab,var(--record-1)_28%,var(--border))] bg-[color-mix(in_oklab,var(--record-1)_9%,var(--card))] text-link"
        >
          <meta.icon className="size-4" strokeWidth={1.6} />
        </span>
      </div>

      <CorePlate figure={meta.figure} />

      <details className="group mt-auto border-t border-border/70 pt-3">
        <summary
          className={cn(
            "flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-xs font-medium text-muted-foreground transition-colors duration-150 ease-out hover:text-link [&::-webkit-details-marker]:hidden",
            focusRing,
          )}
        >
          <span>How I use it</span>
          <ChevronDown
            aria-hidden="true"
            className="size-4 transition-transform duration-200 ease-out group-open:rotate-180 motion-reduce:transition-none"
          />
        </summary>
        <p className="pt-2.5 text-xs leading-relaxed text-pretty text-muted-foreground">
          {meta.body}
        </p>
      </details>
    </article>
  );
}

function GroupCard({
  meta,
  activeStage,
}: {
  meta: GroupMeta;
  activeStage: StageId | null;
}) {
  const matched = activeStage !== null && meta.stages.includes(activeStage);

  return (
    <article
      className={cn(
        "about-bento-card flex h-full w-full flex-col p-5 transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-18px_rgb(0_0_0/0.24)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:min-h-[17.75rem] md:p-6",
        matched && "skills-stage-match",
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border/70 pb-3">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="flex size-6 shrink-0 items-center justify-center rounded-md border border-border bg-muted/60 text-link"
          >
            <meta.icon className="size-3.5" strokeWidth={1.6} />
          </span>
          <h3 className="min-w-0 font-mono text-[0.6875rem] leading-tight font-medium tracking-[0.12em] text-foreground uppercase">
            {meta.group.label}
          </h3>
        </div>
        <span className="shrink-0 font-mono text-[0.625rem] leading-none tracking-[0.08em] text-muted-foreground uppercase tabular-nums">
          Group {meta.index}
        </span>
      </div>

      {matched ? (
        <p className="mt-2 min-h-4 font-mono text-[0.625rem] leading-none tracking-[0.08em] text-link uppercase">
          In this stage
        </p>
      ) : (
        <p aria-hidden="true" className="mt-2 min-h-4" />
      )}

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
              className="inline-flex items-center rounded-lg border border-border bg-muted/40 px-2.5 py-1 text-[0.8125rem] leading-snug text-foreground transition-colors duration-150 ease-out hover:border-[color-mix(in_oklab,var(--link)_38%,var(--border))] hover:bg-[color-mix(in_oklab,var(--link)_7%,var(--card))]"
            >
              {entry.name}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

function StageInspector({ stage }: { stage: Stage | null }) {
  if (!stage) {
    return (
      <div className="flex items-start gap-3 py-1">
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-link"
        >
          <Route className="size-4" strokeWidth={1.6} />
        </span>
        <p className="max-w-[62ch] text-[0.8125rem] leading-relaxed text-muted-foreground">
          Select a stage to see the tools that carry it, the check that closes
          it and the artifact it hands on.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
      <div className="space-y-3.5 lg:col-span-7">
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2 font-mono text-[0.625rem] leading-none tracking-[0.12em] uppercase">
            <span className="text-link">Stage inspector</span>
            <span aria-hidden="true" className="text-muted-foreground">
              /
            </span>
            <span className="text-muted-foreground">{stage.badge}</span>
          </div>
          <h3 className="font-heading text-lg leading-snug font-semibold text-foreground sm:text-xl">
            {stage.title}
          </h3>
          <p className="mt-1 max-w-[58ch] text-[0.8125rem] leading-relaxed text-pretty text-muted-foreground">
            {stage.description}
          </p>
        </div>

        <div>
          <p className="mb-2 font-mono text-[0.625rem] leading-none font-semibold tracking-[0.12em] text-muted-foreground uppercase">
            Tools & instruments
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {stage.tools.map((tool) => (
              <li
                key={tool}
                className="rounded-md border border-[color-mix(in_oklab,var(--link)_30%,var(--border))] bg-card px-2.5 py-1 text-xs leading-snug font-medium text-foreground shadow-sm"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
        <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-3.5">
          <span
            aria-hidden="true"
            className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[color-mix(in_oklab,var(--link)_28%,var(--border))] bg-[color-mix(in_oklab,var(--link)_9%,var(--card))] text-link"
          >
            <CheckCircle2 className="size-4" strokeWidth={1.6} />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[0.625rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
              Quality gate
            </p>
            <p className="mt-1 text-[0.8125rem] leading-snug font-semibold text-foreground">
              {stage.gate}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-3.5">
          <span
            aria-hidden="true"
            className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[color-mix(in_oklab,var(--link)_28%,var(--border))] bg-[color-mix(in_oklab,var(--link)_9%,var(--card))] text-link"
          >
            <PackageOpen className="size-4" strokeWidth={1.6} />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[0.625rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
              Output artifact
            </p>
            <p className="mt-1 text-[0.8125rem] leading-snug font-semibold text-foreground">
              {stage.artifact}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SkillsMatrix() {
  const [filter, setFilter] = useState<SkillFilter>("all");
  const [activeStage, setActiveStage] = useState<StageId | null>(null);

  const showCore = filter === "all" || filter === "core";
  const visibleGroups =
    filter === "all"
      ? groups
      : filter === "core"
        ? []
        : groups.filter((entry) => entry.filter === filter);

  const status =
    activeStage !== null
      ? `${stages.find((stage) => stage.id === activeStage)?.badge} selected.`
      : filter === "all"
        ? `Showing the analyst core and all ${groups.length} skill groups.`
        : filter === "core"
          ? "Showing the analyst core."
          : `Showing ${visibleGroups.length} of ${groups.length} skill groups.`;

  const stageIndex = activeStage
    ? stages.findIndex((stage) => stage.id === activeStage)
    : -1;

  function selectStage(id: StageId) {
    setActiveStage(id);
  }

  return (
    <section
      aria-labelledby="about-skills-heading"
      className="border-t border-border py-14 sm:py-16 lg:py-20"
    >
      <AnimatedContent
        className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12"
        distance={16}
        blur={6}
        duration={0.4}
      >
        <header className="about-bento-card p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-[color-mix(in_oklab,var(--link)_24%,var(--border))] bg-[color-mix(in_oklab,var(--link)_8%,var(--card))] px-3 py-1 font-mono text-[0.625rem] leading-none font-medium tracking-[0.16em] text-link uppercase">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-link"
                />
                02 / Skills
              </p>
              <h2
                id="about-skills-heading"
                className="mt-3 scroll-mt-24 font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-4xl lg:scroll-mt-28"
              >
                A working toolkit
              </h2>
              <p className="mt-3 max-w-[62ch] text-[0.9375rem] leading-relaxed text-pretty text-muted-foreground sm:text-base">
                The analyst core comes first: SQL, Python and Excel. Around it
                sit the automation tools and the communication habits that let
                the analysis reach a decision.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <SummaryTile
                label="Core instruments"
                value={String(core.length).padStart(2, "0")}
              />
              <SummaryTile
                label="Skill groups"
                value={`01 – ${String(groups.length).padStart(2, "0")}`}
              />
            </div>
          </div>
        </header>

        <section
          aria-labelledby="method-pipeline-heading"
          className="about-bento-card mt-4 p-5 sm:p-6"
          onKeyDown={(event) => {
            if (event.key === "Escape") setActiveStage(null);
          }}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Route aria-hidden="true" className="size-4 text-link" />
              <h3
                id="method-pipeline-heading"
                className="font-mono text-[0.6875rem] leading-none font-semibold tracking-[0.16em] text-muted-foreground uppercase"
              >
                Method pipeline
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs leading-snug text-muted-foreground">
                Click or hover a stage to inspect its tools
              </p>
              <button
                type="button"
                onClick={() => setActiveStage(null)}
                disabled={activeStage === null}
                className={cn(
                  "inline-flex min-h-11 items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2.5 py-1 font-mono text-[0.6875rem] leading-none tracking-[0.04em] text-foreground transition-colors duration-150 ease-out hover:bg-card disabled:cursor-not-allowed disabled:opacity-50",
                  focusRing,
                )}
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                Reset
              </button>
            </div>
          </div>

          <div
            role="group"
            aria-label="Method stages"
            className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]"
          >
            {stages.map((stage, index) => {
              const selected = activeStage === stage.id;
              const arrowLit = stageIndex > index;

              return (
                <div key={stage.id} className="contents">
                  <button
                    type="button"
                    aria-pressed={selected}
                    aria-controls="stage-inspector"
                    onClick={() => selectStage(stage.id)}
                    onMouseEnter={() => setActiveStage(stage.id)}
                    onFocus={() => setActiveStage(stage.id)}
                    className={cn(
                      "group flex w-full flex-col justify-between rounded-xl border p-4 text-left transition-colors duration-150 ease-out",
                      selected
                        ? "border-[color-mix(in_oklab,var(--link)_52%,var(--border))] bg-[color-mix(in_oklab,var(--link)_8%,var(--card))]"
                        : "border-border bg-muted/40 hover:border-[color-mix(in_oklab,var(--link)_42%,var(--border))] hover:bg-[color-mix(in_oklab,var(--link)_6%,var(--card))]",
                      focusRing,
                    )}
                  >
                    <span className="mb-3 flex w-full items-center justify-between gap-2">
                      <span className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "size-2 rounded-full",
                            selected ? "bg-link" : "bg-border",
                          )}
                        />
                        <span
                          className={cn(
                            "font-mono text-[0.625rem] leading-none font-semibold tracking-[0.16em] uppercase",
                            selected ? "text-link" : "text-muted-foreground",
                          )}
                        >
                          {stage.badge}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-7 items-center justify-center rounded-lg border",
                          selected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-card text-muted-foreground",
                        )}
                      >
                        <stage.icon className="size-4" strokeWidth={1.6} />
                      </span>
                    </span>
                    <span>
                      <span
                        className="block font-mono text-xs leading-none font-semibold tracking-[0.08em] text-foreground uppercase sm:text-[0.8125rem]"
                      >
                        {stage.label}
                      </span>
                      <span className="mt-1.5 block text-xs leading-snug text-muted-foreground">
                        {stage.short}
                      </span>
                    </span>
                  </button>

                  {index < stages.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "hidden items-center justify-center px-0.5 lg:flex",
                        arrowLit ? "text-link" : "text-border",
                      )}
                    >
                      <ArrowRight className="size-4" strokeWidth={1.8} />
                    </span>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div
            id="stage-inspector"
            role="region"
            aria-label="Selected stage details"
            className="mt-4 rounded-xl border border-border bg-muted/40 p-4 transition-colors duration-150 ease-out sm:p-5"
          >
            <StageInspector
              stage={
                stages.find((stage) => stage.id === activeStage) ?? null
              }
            />
          </div>
        </section>

        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 font-mono text-[0.6875rem] leading-none tracking-[0.12em] text-muted-foreground uppercase">
            <ListFilter aria-hidden="true" className="size-4 text-link" />
            Filter skills
          </div>
          <div
            role="group"
            aria-label="Filter skill groups"
            className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-border bg-muted/60 p-1.5"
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
                      ? "bg-primary text-primary-foreground shadow-sm"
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
            <ul className="mt-4 grid grid-cols-1 gap-4 md:auto-rows-fr md:grid-cols-2 lg:grid-cols-3">
              {core.map((entry) => (
                <li key={entry.item.name} className="flex">
                  <CoreCard meta={entry} activeStage={activeStage} />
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
            <ul className="mt-4 grid grid-cols-1 gap-4 md:auto-rows-fr md:grid-cols-2 lg:grid-cols-3">
              {visibleGroups.map((entry) => (
                <li key={entry.group.label} className="flex">
                  <GroupCard meta={entry} activeStage={activeStage} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <footer className="mt-8 rounded-xl border border-border bg-card/60 px-6 py-5">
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
      </AnimatedContent>
    </section>
  );
}
