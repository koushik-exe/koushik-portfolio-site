"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import {
  Copy,
  FileText,
  FolderTree,
  Image as ImageIcon,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { fileFlowStages, sketchNote } from "@/lib/fileflow";
import type { FileFlowTone } from "@/lib/fileflow";
import { cn } from "@/lib/utils";

const toneText: Record<FileFlowTone, string> = {
  success: "text-success",
  warning: "text-warning",
  link: "text-link",
  muted: "text-muted-foreground",
};

const stageIcons: Record<string, LucideIcon> = {
  classify: FolderTree,
  exif: ImageIcon,
  dedupe: Copy,
  verify: ShieldCheck,
  report: FileText,
};

const stageIconTone: Record<string, string> = {
  classify: "text-link",
  exif: "text-link",
  dedupe: "text-warning",
  verify: "text-success",
  report: "text-foreground",
};

/**
 * The five-step walkthrough. Tabs follow the WAI-ARIA tabs pattern with a
 * roving tabindex and arrow keys; the output strip is a polite live region.
 * The code is a labelled sketch, and no step shows a run count.
 */
export function StageInspector() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);

  const stage = fileFlowStages[active] ?? fileFlowStages[0];

  function moveTo(index: number) {
    setActive(index);
    tabsRef.current[index]?.focus();
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = fileFlowStages.length - 1;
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
      id="fileflow-inspector"
      aria-labelledby="fileflow-flow-title"
      className="grid scroll-mt-24 items-start gap-6 lg:grid-cols-12"
    >
      <div className="flex flex-col gap-4 lg:col-span-5">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-success uppercase">
            How FileFlow works
          </span>
          <h2
            id="fileflow-flow-title"
            className="font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-3xl"
          >
            Two-phase execution flow
          </h2>
          <p className="max-w-[52ch] text-base leading-relaxed text-pretty text-muted-foreground">
            Select a step to see the logic behind it and the kind of output it
            produces.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="FileFlow execution stages"
          aria-orientation="vertical"
          className="flex flex-col gap-2.5"
        >
          {fileFlowStages.map((item, index) => {
            const Icon = stageIcons[item.id] ?? FileText;
            const selected = index === active;

            return (
              <button
                key={item.id}
                ref={(element) => {
                  tabsRef.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`fileflow-tab-${item.id}`}
                aria-selected={selected}
                aria-controls="fileflow-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={cn(
                  "flex min-h-11 items-start gap-3 rounded-xl border p-4 text-left transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  selected
                    ? "border-success bg-card shadow-sm"
                    : "border-border bg-card hover:border-input",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-muted",
                    stageIconTone[item.id] ?? "text-foreground",
                  )}
                >
                  <Icon className="size-4" />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span
                    className={cn(
                      "font-mono text-[0.6875rem] tracking-[0.14em] uppercase tabular-nums",
                      selected ? "text-success" : "text-muted-foreground",
                    )}
                  >
                    {item.kicker}
                  </span>
                  <span className="text-sm leading-snug font-semibold text-foreground">
                    {item.title}
                  </span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {item.detail}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="fileflow-panel"
        role="tabpanel"
        aria-labelledby={`fileflow-tab-${stage.id}`}
        tabIndex={0}
        className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:col-span-7"
      >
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
            <ShieldCheck aria-hidden="true" className="size-3.5" />
            {stage.badge}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="grid grid-cols-5 gap-1.5 border-b border-border bg-card px-4 py-2.5"
        >
          {fileFlowStages.map((item, index) => (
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
          <pre className="font-mono text-[0.8125rem] leading-relaxed text-foreground">
            <code>{stage.code}</code>
          </pre>
        </div>

        <div className="flex flex-col gap-3 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
              Sample output
            </span>
            <span
              aria-live="polite"
              className="font-mono text-xs text-muted-foreground tabular-nums"
            >
              {stage.status}
            </span>
          </div>

          <div
            aria-live="polite"
            className="flex flex-col gap-1.5 rounded-lg border border-border bg-background p-3.5 font-mono text-[0.8125rem] leading-relaxed"
          >
            {stage.output.map((row) => (
              <div
                key={row.label}
                className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5"
              >
                <span className="break-all text-foreground">{row.label}</span>
                <span className={cn("text-right", toneText[row.tone])}>
                  {row.result}
                </span>
              </div>
            ))}
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            {sketchNote}
          </p>
        </div>
      </div>
    </section>
  );
}
