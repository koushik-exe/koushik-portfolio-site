import {
  CircleCheck,
  Cpu,
  Fingerprint,
  Play,
  Table2,
  Workflow,
} from "lucide-react";

import { n8nSpecs } from "@/lib/n8n-platform";
import type { N8nTone } from "@/lib/n8n-platform";
import { cn } from "@/lib/utils";

import { ToolIcon } from "../tool-icon";

const toneText: Record<N8nTone, string> = {
  success: "text-success",
  warning: "text-warning",
  link: "text-link",
  muted: "text-muted-foreground",
};

const specIcons = {
  workflow: Workflow,
  cpu: Cpu,
  fingerprint: Fingerprint,
  sheet: Table2,
};

export type N8nFacts = {
  title: string;
  summary: string;
  status: string;
  result: string;
  tools: readonly string[];
};

/**
 * The n8n opener: category and pipeline badges, the published tool set, the
 * title, the published summary, a jump to the walkthrough, four spec tiles and
 * the honest record line.
 */
export function N8nHero({
  project,
  titleId,
}: {
  project: N8nFacts;
  titleId: string;
}) {
  return (
    <header className="flex flex-col gap-6 border-b border-border pb-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 font-mono text-[0.6875rem] tracking-[0.14em] text-warning uppercase">
            <Workflow aria-hidden="true" className="size-3.5" />
            02 · Automation &amp; local AI
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 font-mono text-[0.6875rem] tracking-[0.14em] text-success uppercase">
            <CircleCheck aria-hidden="true" className="size-3.5" />
            5-stage pipeline · Local model
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-[0.75rem] text-foreground shadow-sm"
            >
              <ToolIcon tool={tool} className="size-4" />
              <span>{tool}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="grid items-end gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-8">
          <h1
            id={titleId}
            className="font-heading text-4xl leading-[1.1] font-semibold tracking-[-0.02em] text-balance text-foreground sm:text-5xl"
          >
            {project.title}{" "}
            <span className="font-normal italic text-muted-foreground">
              explanation
            </span>
          </h1>
          <p className="max-w-[62ch] text-lg leading-relaxed text-pretty text-muted-foreground">
            {project.summary}
          </p>
        </div>

        <div className="flex lg:col-span-4 lg:justify-end">
          <a
            href="#n8n-inspector"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Play aria-hidden="true" className="size-4" />
            Step through the 5 stages
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-4">
        {n8nSpecs.map((spec) => {
          const Icon = specIcons[spec.icon];

          return (
            <div
              key={spec.label}
              className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted",
                  toneText[spec.tone],
                )}
              >
                <Icon className="size-4" />
              </span>
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
                  {spec.label}
                </span>
                <span className="text-sm font-medium text-foreground">
                  {spec.value}
                </span>
                <span
                  className={cn(
                    "mt-0.5 font-mono text-[0.6875rem]",
                    toneText[spec.tone],
                  )}
                >
                  {spec.note}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-4 font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
        <span>Status · {project.status}</span>
        <span>Result · {project.result}</span>
        <span>Tool · {project.tools.join(", ")}</span>
      </div>
    </header>
  );
}
