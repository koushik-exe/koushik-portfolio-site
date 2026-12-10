"use client";

import { Fragment, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import {
  ArrowRight,
  CircleCheck,
  Cpu,
  FileJson,
  Filter,
  Fingerprint,
  Search,
  Table2,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import {
  n8nFunnel,
  n8nFunnelNote,
  n8nSketchNote,
  n8nStages,
} from "@/lib/n8n-platform";
import type { N8nTone } from "@/lib/n8n-platform";
import { cn } from "@/lib/utils";

const toneText: Record<N8nTone, string> = {
  success: "text-success",
  warning: "text-warning",
  link: "text-link",
  muted: "text-muted-foreground",
};

const stageIcons: Record<string, LucideIcon> = {
  search: Search,
  parse: FileJson,
  dedupe: Fingerprint,
  score: Cpu,
  log: Table2,
};

const stageTones: Record<string, N8nTone> = {
  search: "warning",
  parse: "warning",
  dedupe: "warning",
  score: "success",
  log: "link",
};

const badgeIcons: Record<string, LucideIcon> = {
  score: Cpu,
  log: Table2,
};

const funnelIcons = {
  search: Search,
  filter: Filter,
  cpu: Cpu,
  check: CircleCheck,
};

/**
 * The owner-supplied node graph and payload inspector, rebuilt as one
 * WAI-ARIA tab set: the five node cards select a stage (roving tabindex,
 * arrow/Home/End keys) and the panel below follows. Every payload is a
 * labelled sketch, and the funnel shows no run counts.
 */
export function StageWorkspace() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);

  const stage = n8nStages[active] ?? n8nStages[0];
  const BadgeIcon = badgeIcons[stage.id] ?? Workflow;

  function moveTo(index: number) {
    setActive(index);
    tabsRef.current[index]?.focus();
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = n8nStages.length - 1;
    let next: number | null = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = index === last ? 0 : index + 1;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = index === 0 ? last : index - 1;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = last;
    }

    if (next === null) return;
    event.preventDefault();
    moveTo(next);
  }

  return (
    <section
      id="n8n-inspector"
      aria-labelledby="n8n-workflow"
      className="flex scroll-mt-24 flex-col gap-6"
    >
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-success uppercase">
              <Workflow aria-hidden="true" className="size-3.5" />
              Visual workflow · Five stages
            </span>
            <h2
              id="n8n-workflow"
              className="font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-3xl"
            >
              From a LinkedIn listing to a scored sheet
            </h2>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3.5 py-1.5 font-mono text-xs text-muted-foreground">
            <CircleCheck aria-hidden="true" className="size-3.5 text-success" />
            Select a stage to inspect it
          </span>
        </div>

        <div className="case-dot-grid mt-6 rounded-2xl border border-border bg-background p-4 lg:p-5">
          <div
            role="tablist"
            aria-label="n8n pipeline stages"
            className="flex flex-col gap-2.5 lg:flex-row lg:items-stretch"
          >
            {n8nStages.map((item, index) => {
              const Icon = stageIcons[item.id] ?? Workflow;
              const selected = index === active;
              const tone = stageTones[item.id] ?? "success";

              return (
                <Fragment key={item.id}>
                  <button
                    ref={(element) => {
                      tabsRef.current[index] = element;
                    }}
                    type="button"
                    role="tab"
                    id={`n8n-tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls="n8n-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                    className={cn(
                      "flex w-full flex-col justify-between gap-3 rounded-xl border bg-card p-4 text-left transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:flex-1",
                      selected
                        ? "border-success shadow-sm"
                        : "border-border hover:border-input",
                    )}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "font-mono text-[0.6875rem] tracking-[0.14em] uppercase",
                          selected ? "text-success" : toneText[tone],
                        )}
                      >
                        {item.kicker}
                      </span>
                      <Icon
                        aria-hidden="true"
                        className={cn(
                          "size-4",
                          selected ? "text-success" : toneText[tone],
                        )}
                      />
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-foreground">
                        {item.title}
                      </span>
                      <span className="font-mono text-[0.6875rem] text-muted-foreground">
                        {item.short}
                      </span>
                    </span>
                  </button>

                  {index < n8nStages.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="hidden items-center justify-center text-muted-foreground lg:flex"
                    >
                      <ArrowRight className="size-4" />
                    </span>
                  ) : null}
                </Fragment>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-border pt-4 sm:grid-cols-4">
            {n8nFunnel.map((cell) => {
              const Icon = funnelIcons[cell.icon];

              return (
                <div
                  key={cell.label}
                  className="flex items-center gap-2.5 rounded-lg border border-border bg-card px-3 py-2 font-mono text-xs"
                >
                  <Icon
                    aria-hidden="true"
                    className={cn("size-4 shrink-0", toneText[cell.tone])}
                  />
                  <span className="flex min-w-0 flex-col">
                    <span className="font-medium text-foreground">
                      {cell.label}
                    </span>
                    <span className="text-[0.6875rem] text-muted-foreground">
                      {cell.caption}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>

          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            {n8nFunnelNote}
          </p>
        </div>
      </div>

      <div
        id="n8n-panel"
        role="tabpanel"
        aria-labelledby={`n8n-tab-${stage.id}`}
        tabIndex={0}
        className="grid items-start gap-6 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:grid-cols-12"
      >
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-success uppercase">
              <Workflow aria-hidden="true" className="size-3.5" />
              Stage inspector
            </span>
            <h2
              id="n8n-stage-title"
              className="font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-3xl"
            >
              {stage.title}
            </h2>
            <p className="max-w-[52ch] text-base leading-relaxed text-pretty text-muted-foreground">
              {stage.detail}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
                <Workflow aria-hidden="true" className="size-3.5 text-success" />
                Channel
              </span>
              <strong className="text-sm font-medium text-foreground">
                {stage.channel}
              </strong>
            </div>
            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
                <FileJson aria-hidden="true" className="size-3.5 text-link" />
                Output
              </span>
              <strong className="text-sm font-medium text-foreground">
                {stage.output}
              </strong>
            </div>
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted px-4 py-3">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-border" />
                <span className="size-2.5 rounded-full bg-border" />
                <span className="size-2.5 rounded-full bg-border" />
              </span>
              <span className="font-mono text-xs text-foreground">
                {stage.filename}
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[0.6875rem] text-success">
              <BadgeIcon aria-hidden="true" className="size-3.5" />
              {stage.badge}
            </span>
          </div>

          <div
            aria-hidden="true"
            className="grid grid-cols-5 gap-1.5 border-b border-border bg-card px-4 py-2.5"
          >
            {n8nStages.map((item, index) => (
              <span
                key={item.id}
                className={cn(
                  "h-1.5 rounded-full transition-colors duration-150 ease-out",
                  index <= active ? "bg-success" : "bg-muted",
                )}
              />
            ))}
          </div>

          <div className="case-dot-grid overflow-x-auto border-b border-border bg-background px-5 py-4">
            <pre className="min-w-0 font-mono text-[0.8125rem] leading-relaxed text-foreground">
              <code>{stage.code}</code>
            </pre>
          </div>

          <div className="flex flex-col gap-2 px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
                Stage payload
              </span>
              <span
                aria-live="polite"
                className="font-mono text-[0.6875rem] text-muted-foreground"
              >
                {stage.badge}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {n8nSketchNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
