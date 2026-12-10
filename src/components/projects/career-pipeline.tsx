"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

type CareerStage = {
  /** Tool that does the work at this stage. */
  tool: "n8n" | "Ollama" | "Google Sheets";
  label: string;
  detail: string;
  tone: "warning" | "success" | "link";
};

/**
 * The five published stages, in the profile's order. The detail lines say
 * what each stage does; no fit score, count or timing is invented.
 */
const stages: readonly CareerStage[] = [
  {
    tool: "n8n",
    label: "Search parameters",
    detail: "Builds the search inputs and filters that start the run.",
    tone: "warning",
  },
  {
    tool: "n8n",
    label: "Job parsing",
    detail:
      "Extracts the role, company, description and requirements from each listing.",
    tone: "warning",
  },
  {
    tool: "n8n",
    label: "Deduplication",
    detail: "Drops listings that already appeared in an earlier run.",
    tone: "warning",
  },
  {
    tool: "Ollama",
    label: "AI match scoring",
    detail:
      "The local model scores each listing against the skills extracted from my resume.",
    tone: "success",
  },
  {
    tool: "Google Sheets",
    label: "Google Sheets logging",
    detail: "Appends the listing, fit score and link to a tracking sheet.",
    tone: "link",
  },
];

const toneClass = {
  warning: "text-warning",
  success: "text-success",
  link: "text-link",
} as const;

/** The n8n card's five-stage pipeline and its live stage description. */
export function CareerPipeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = stages[activeIndex] ?? stages[0];

  return (
    <div className="rounded-xl border border-border bg-background p-4">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5">
        {stages.map((stage, index) => {
          const pressed = index === activeIndex;

          return (
            <button
              key={stage.label}
              type="button"
              aria-pressed={pressed}
              aria-controls="career-inspector"
              onClick={() => setActiveIndex(index)}
              className={cn(
                "min-h-14 rounded-lg border p-3 text-left transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                pressed
                  ? "border-link bg-accent"
                  : "border-border bg-card hover:border-input hover:bg-muted",
              )}
            >
              <span
                className={cn(
                  "mb-1 block font-mono text-[0.6875rem] leading-none",
                  toneClass[stage.tone],
                )}
              >
                {String(index + 1).padStart(2, "0")} · {stage.tool}
              </span>
              <span className="block text-xs leading-snug font-semibold text-foreground">
                {stage.label}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="career-inspector"
        role="status"
        aria-live="polite"
        className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-lg border border-border bg-card px-4 py-3 font-mono text-[0.75rem] leading-relaxed"
      >
        <span className="text-success">
          STAGE {String(activeIndex + 1).padStart(2, "0")} ·{" "}
          {active.tool.toUpperCase()}
        </span>
        <span className="text-muted-foreground">{active.detail}</span>
      </div>
    </div>
  );
}
