import {
  ArrowRight,
  Briefcase,
  ChevronRight,
  Cpu,
  FileSpreadsheet,
  FileText,
  Fingerprint,
  SlidersHorizontal,
  Target,
} from "lucide-react";

import { BentoCard } from "@/components/home/bento-card";
import { FileFlowCard } from "@/components/home/fileflow-card";
import { ProjectCardHeader } from "@/components/home/project-card-header";
import { ProjectFigure } from "@/components/home/project-figure";
import type { HomeProjectConfig } from "@/lib/home";
import type { ProjectModel } from "@/generated/prisma/models";

type ProjectCardProps = {
  project: ProjectModel;
  config: HomeProjectConfig;
};

/** The five real stages, in the published order. */
const stageIcons = [
  SlidersHorizontal,
  FileText,
  Fingerprint,
  Target,
  FileSpreadsheet,
] as const;

/** Entry point, processor and destination, drawn with the real tools. */
const pathIcons = [Briefcase, Cpu, FileSpreadsheet] as const;

/** One project as a single-anchor card with its real system plate. */
export function ProjectCard({ project, config }: ProjectCardProps) {
  if (project.slug === "fileflow") {
    return <FileFlowCard project={project} config={config} />;
  }

  const titleId = `project-${project.slug}-title`;
  const path = config.path ?? [];
  const stages = config.stages;

  return (
    <BentoCard
      href={`/projects/${project.slug}`}
      ariaLabelledBy={titleId}
      className="gap-5"
    >
      <ProjectCardHeader
        index={config.index}
        tools={project.tools}
        status={project.status}
      />

      <div>
        <h3
          id={titleId}
          className="font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.015em] text-balance text-foreground transition-colors duration-200 ease-out group-hover/card:text-link"
        >
          {project.title}
        </h3>
        <p className="mt-3 max-w-[54ch] text-[0.875rem] leading-relaxed text-pretty text-muted-foreground">
          {project.summary}
        </p>
      </div>

      <ProjectFigure
        index="Fig. 02"
        label={config.stageLabel}
        count={`${String(stages.length).padStart(2, "0")} stages`}
      >
        {path.length > 0 ? (
          <div className="mt-5">
            <div className="flex items-baseline justify-between gap-3 font-mono text-[0.6875rem] leading-none tracking-[0.14em] text-muted-foreground uppercase">
              <span>Data path</span>
              <span className="tabular-nums">
                {String(path.length).padStart(2, "0")} nodes
              </span>
            </div>

            <ol
              aria-label="Data path"
              className="relative mt-4 grid grid-cols-3"
            >
              <span
                aria-hidden="true"
                className="absolute top-[18px] right-[16.67%] left-[16.67%] h-px bg-diagram"
              />

              {path.map((node, index) => {
                const Icon = pathIcons[index] ?? Briefcase;

                return (
                  <li
                    key={node.role}
                    className="relative z-10 flex min-w-0 flex-col items-center text-center"
                  >
                    <span
                      aria-hidden="true"
                      className="flex size-9 items-center justify-center rounded-full border border-diagram bg-card text-link"
                    >
                      <Icon className="size-4" strokeWidth={1.5} />
                    </span>
                    <span className="mt-2 text-[0.8125rem] leading-snug text-foreground">
                      {node.label}
                    </span>
                    <span className="mt-0.5 font-mono text-[0.6875rem] leading-none tracking-[0.14em] text-muted-foreground uppercase">
                      {node.role}
                    </span>

                    {index < path.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="absolute top-[18px] left-full z-20 -translate-x-1/2 -translate-y-1/2 bg-card p-0.5"
                      >
                        <ChevronRight
                          className="size-3 text-muted-foreground"
                          strokeWidth={1.5}
                        />
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </div>
        ) : null}

        <div className="mt-5 border-t border-border pt-4">
          <p
            id={`${titleId}-pipeline-label`}
            className="font-mono text-[0.6875rem] leading-none tracking-[0.14em] text-muted-foreground uppercase"
          >
            The pipeline
          </p>

          <ol aria-labelledby={`${titleId}-pipeline-label`} className="mt-4">
            {stages.map((stage, index) => {
              const Icon = stageIcons[index] ?? SlidersHorizontal;

              return (
                <li
                  key={stage}
                  className="relative grid grid-cols-[2rem_1fr] gap-3 pb-4 last:pb-0"
                >
                  {index < stages.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute top-8 bottom-0 left-4 w-px bg-diagram"
                    />
                  ) : null}
                  <span
                    aria-hidden="true"
                    className="relative z-10 flex size-8 items-center justify-center rounded-full border border-diagram bg-card text-link"
                  >
                    <Icon className="size-4" strokeWidth={1.5} />
                  </span>
                  <span className="flex min-w-0 items-baseline gap-2 pt-1">
                    <span className="font-mono text-[0.6875rem] leading-none text-link tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.8125rem] leading-snug text-foreground">
                      {stage}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </ProjectFigure>

      <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-border pt-4">
        <p className="max-w-[30ch] font-mono text-[0.6875rem] leading-snug text-muted-foreground">
          {config.detail}
        </p>
        <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-foreground transition-colors duration-200 ease-out group-hover/card:text-link">
          Read case study
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-150 ease-out group-hover/card:translate-x-0.5"
          />
        </span>
      </div>
    </BentoCard>
  );
}
