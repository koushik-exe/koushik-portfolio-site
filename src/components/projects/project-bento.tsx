import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import {
  projectToolMeta,
  toolKeyFor,
  type ProjectCardData,
} from "@/lib/project-tools";
import { cn } from "@/lib/utils";

import { CareerPipeline } from "./career-pipeline";
import { FileFlowWorkbench } from "./fileflow-workbench";
import { GridSandbox } from "./grid-sandbox";
import { ToolIcon } from "./tool-icon";

type ProjectBentoProps = {
  project: ProjectCardData;
  index: number;
  activeTool: string | null;
  onFilter: (tool: string) => void;
};

type CardBodyProps = ProjectBentoProps & {
  titleId: string;
};

const categoryTone = {
  warning: "text-warning",
  success: "text-success",
  link: "text-link",
} as const;

function Category({
  index,
  tone,
  children,
}: {
  index: number;
  tone: keyof typeof categoryTone;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "font-mono text-[0.6875rem] tracking-[0.16em] uppercase",
        categoryTone[tone],
      )}
    >
      {String(index).padStart(2, "0")} · {children}
    </span>
  );
}

function SpecChip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded border border-border bg-background px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.12em] text-muted-foreground uppercase">
      {children}
    </span>
  );
}

function ToolChip({
  tool,
  activeTool,
  onFilter,
}: {
  tool: string;
  activeTool: string | null;
  onFilter: (tool: string) => void;
}) {
  const key = toolKeyFor(tool);
  const label = key ? projectToolMeta[key].label : tool;
  const active = activeTool === tool;

  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={() => onFilter(tool)}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-full border px-3 font-mono text-xs transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
        active
          ? "border-link bg-accent text-foreground"
          : "border-border bg-background text-foreground hover:border-input hover:bg-muted",
      )}
    >
      <ToolIcon tool={tool} className="size-4" />
      <span>{label}</span>
    </button>
  );
}

function CardCta({
  slug,
  children,
}: {
  slug: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="size-4" />
    </Link>
  );
}

function FileFlowBody({ project, index, activeTool, onFilter, titleId }: CardBodyProps) {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      <div className="flex flex-col gap-6 lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Category index={index} tone="warning">
            File automation
          </Category>
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <ToolChip
                key={tool}
                tool={tool}
                activeTool={activeTool}
                onFilter={onFilter}
              />
            ))}
          </div>
        </div>

        <div>
          <h2
            id={titleId}
            className="font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.015em] text-balance text-foreground"
          >
            {project.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-pretty text-muted-foreground">
            {project.summary}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <SpecChip>SHA-256</SpecChip>
            <SpecChip>EXIF</SpecChip>
            <SpecChip>2-phase verify</SpecChip>
            <SpecChip>Log + report</SpecChip>
          </div>
        </div>

        <div>
          <CardCta slug={project.slug}>Read the FileFlow case study</CardCta>
        </div>
      </div>

      <div className="lg:col-span-7">
        <FileFlowWorkbench />
      </div>
    </div>
  );
}

function CareerBody({ project, index, activeTool, onFilter, titleId }: CardBodyProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-7">
          <Category index={index} tone="success">
            Automation &amp; local AI
          </Category>
          <h2
            id={titleId}
            className="font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.015em] text-balance text-foreground"
          >
            {project.title}
          </h2>
          <p className="max-w-[62ch] text-base leading-relaxed text-pretty text-muted-foreground">
            {project.summary}
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <ToolChip
                key={tool}
                tool={tool}
                activeTool={activeTool}
                onFilter={onFilter}
              />
            ))}
          </div>
          <CardCta slug={project.slug}>
            Read the Platform v2 case study
          </CardCta>
        </div>
      </div>

      <CareerPipeline />
    </div>
  );
}

function PortfolioBody({ project, index, activeTool, onFilter, titleId }: CardBodyProps) {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      <div className="flex flex-col gap-6 lg:col-span-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Category index={index} tone="link">
            Frontend &amp; scroll effects
          </Category>
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <ToolChip
                key={tool}
                tool={tool}
                activeTool={activeTool}
                onFilter={onFilter}
              />
            ))}
          </div>
        </div>

        <div>
          <h2
            id={titleId}
            className="font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.015em] text-balance text-foreground"
          >
            {project.title}
          </h2>
          <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-pretty text-muted-foreground">
            {project.summary}
          </p>
        </div>

        <div>
          <CardCta slug={project.slug}>
            Read the portfolio case study
          </CardCta>
        </div>
      </div>

      <div className="lg:col-span-6">
        <GridSandbox />
      </div>
    </div>
  );
}

function GenericBody({ project, index, activeTool, onFilter, titleId }: CardBodyProps) {
  return (
    <div className="flex flex-col gap-6">
      <Category index={index} tone="link">
        {project.status}
      </Category>
      <h2
        id={titleId}
        className="font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.015em] text-balance text-foreground"
      >
        {project.title}
      </h2>
      <p className="max-w-[62ch] text-base leading-relaxed text-pretty text-muted-foreground">
        {project.summary}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.tools.map((tool) => (
          <ToolChip
            key={tool}
            tool={tool}
            activeTool={activeTool}
            onFilter={onFilter}
          />
        ))}
      </div>
      <div>
        <CardCta slug={project.slug}>Read the case study</CardCta>
      </div>
    </div>
  );
}

/**
 * One project as a bento card. The card is not a single link because it
 * contains real controls (tool filters and sample views); the titled CTA is
 * the route to the project page, and each card keeps its own heading.
 */
export function ProjectBento(props: ProjectBentoProps) {
  const { project, activeTool } = props;
  const titleId = `project-title-${project.slug}`;
  const hidden = activeTool !== null && !project.tools.includes(activeTool);

  const body =
    project.slug === "fileflow" ? (
      <FileFlowBody {...props} titleId={titleId} />
    ) : project.slug === "n8n-ai-career-platform" ? (
      <CareerBody {...props} titleId={titleId} />
    ) : project.slug === "developer-portfolio-website" ? (
      <PortfolioBody {...props} titleId={titleId} />
    ) : (
      <GenericBody {...props} titleId={titleId} />
    );

  return (
    <article
      aria-labelledby={titleId}
      hidden={hidden}
      className={cn(
        "rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors duration-150 ease-out hover:border-input sm:p-8",
        hidden && "hidden",
      )}
    >
      {body}
    </article>
  );
}
