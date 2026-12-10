"use client";

import { projectToolMeta, toolKeyFor } from "@/lib/project-tools";
import { cn } from "@/lib/utils";

import { ToolIcon } from "./tool-icon";

type FilterDockProps = {
  /** Distinct tool names across the published projects, in first-seen order. */
  tools: readonly string[];
  projectsCount: number;
  visibleCount: number;
  activeTool: string | null;
  onChange: (tool: string | null) => void;
};

/**
 * The interactive stack dock from the owner-supplied design. Each tool is a
 * real filter button; the active state is announced with `aria-pressed` and
 * carried by a border and fill, so colour is never the only cue.
 */
export function FilterDock({
  tools,
  projectsCount,
  visibleCount,
  activeTool,
  onChange,
}: FilterDockProps) {
  const activeKey = activeTool ? toolKeyFor(activeTool) : null;
  const activeSpec = activeKey ? projectToolMeta[activeKey].spec : null;

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase">
          Filter by tool
        </p>
        <button
          type="button"
          aria-pressed={activeTool === null}
          onClick={() => onChange(null)}
          className={cn(
            "inline-flex min-h-11 items-center rounded-full border px-4 font-mono text-xs tabular-nums transition-colors duration-150 ease-out hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
            activeTool === null
              ? "border-link bg-accent text-foreground"
              : "border-border bg-background text-muted-foreground",
          )}
        >
          All · {projectsCount}
        </button>
      </div>

      <div
        role="group"
        aria-label="Filter projects by tool"
        className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6"
      >
        {tools.map((tool) => {
          const key = toolKeyFor(tool);
          const label = key ? projectToolMeta[key].label : tool;
          const active = activeTool === tool;

          return (
            <button
              key={tool}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(tool)}
              className={cn(
                "flex min-h-14 flex-col items-center justify-center gap-1.5 rounded-lg border p-2 transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                active
                  ? "border-link bg-accent text-foreground"
                  : "border-border bg-background text-foreground hover:border-input hover:bg-muted",
              )}
            >
              <ToolIcon tool={tool} className="size-5" />
              <span className="font-mono text-[0.6875rem] leading-none">
                {label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-3.5 py-2.5">
        <p
          aria-live="polite"
          className="font-mono text-[0.75rem] leading-relaxed text-muted-foreground"
        >
          {activeSpec ??
            "Select any tool to filter the builds and see its exact role."}
        </p>
        <span className="shrink-0 font-mono text-[0.75rem] text-success tabular-nums">
          {visibleCount}/{projectsCount}
        </span>
      </div>
    </div>
  );
}
