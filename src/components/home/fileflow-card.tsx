import {
  ArrowRight,
  ChevronRight,
  Fingerprint,
  FolderTree,
  Image as ImageIcon,
  ScanLine,
  ScrollText,
  ShieldCheck,
} from "lucide-react";

import { BentoCard } from "@/components/home/bento-card";
import { ProjectCardHeader } from "@/components/home/project-card-header";
import { ProjectFigure } from "@/components/home/project-figure";
import type { HomeProjectConfig } from "@/lib/home";
import type { ProjectModel } from "@/generated/prisma/models";

type FileFlowCardProps = {
  project: ProjectModel;
  config: HomeProjectConfig;
};

/** The four real stages, in the published order. */
const stageIcons = [ScanLine, FolderTree, ShieldCheck, ScrollText] as const;

/** The same four mechanics, set as a spec sheet under the flow. */
const specIcons = [FolderTree, Fingerprint, ImageIcon, ScrollText] as const;

/**
 * FileFlow gets the richer project card: a two-phase system plate and a spec
 * sheet. Every label restates the published summary, the ordered lists are
 * the text equivalents, and all connectors are decorative (DESIGN 25.7).
 * The generic card still serves n8n.
 */
export function FileFlowCard({ project, config }: FileFlowCardProps) {
  const titleId = `project-${project.slug}-title`;
  const phases = config.phases ?? [];
  const specs = config.specs ?? [];
  const phaseOffsets = phases.map((_, index) =>
    phases
      .slice(0, index)
      .reduce((total, phase) => total + phase.stageCount, 0),
  );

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
        index="Fig. 01"
        label={config.stageLabel}
        count={`${String(config.stages.length).padStart(2, "0")} stages`}
        className="flex flex-1 flex-col"
      >
        <div className="relative mt-5 grid gap-6 lg:grid-cols-2 lg:gap-0">
          {phases.map((phase, phaseIndex) => {
            const listOffset = phaseOffsets[phaseIndex] ?? 0;
            const phaseHeadingId = `${titleId}-phase-${phaseIndex + 1}`;
            const phaseStages = config.stages.slice(
              listOffset,
              listOffset + phase.stageCount,
            );
            const phaseNotes = config.stageNotes?.slice(
              listOffset,
              listOffset + phase.stageCount,
            );

            return (
              <div
                key={phase.label}
                className={
                  phaseIndex === 0
                    ? "lg:pr-6"
                    : "lg:border-l lg:border-border lg:pl-6"
                }
              >
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="flex size-6 shrink-0 items-center justify-center rounded-md border border-diagram font-mono text-[0.6875rem] leading-none text-link tabular-nums"
                  >
                    {String(phaseIndex + 1).padStart(2, "0")}
                  </span>
                  <span
                    id={phaseHeadingId}
                    className="font-mono text-[0.6875rem] leading-none tracking-[0.14em] text-muted-foreground uppercase"
                  >
                    {phase.label}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-border" />
                </div>

                <ol
                  aria-labelledby={phaseHeadingId}
                  className="relative mt-5 grid grid-cols-2 gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-6 right-[25%] left-[25%] h-px bg-diagram"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-6 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 bg-card p-0.5"
                  >
                    <ChevronRight
                      className="size-3 text-muted-foreground"
                      strokeWidth={1.5}
                    />
                  </span>

                  {phaseStages.map((stage, index) => {
                    const Icon = stageIcons[listOffset + index] ?? ScanLine;

                    return (
                      <li
                        key={stage}
                        className="flex min-w-0 flex-col items-center text-center"
                      >
                        <span
                          aria-hidden="true"
                          className="relative z-10 flex size-12 items-center justify-center rounded-full border border-diagram bg-card text-link"
                        >
                          <Icon className="size-5" strokeWidth={1.5} />
                        </span>
                        <span className="mt-3 flex items-baseline justify-center gap-1.5">
                          <span className="font-mono text-[0.6875rem] leading-none text-link tabular-nums">
                            {String(listOffset + index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[0.8125rem] leading-snug text-foreground">
                            {stage}
                          </span>
                        </span>
                        {phaseNotes?.[index] ? (
                          <span className="mt-1.5 max-w-[18ch] text-[0.6875rem] leading-snug text-pretty text-muted-foreground">
                            {phaseNotes[index]}
                          </span>
                        ) : null}
                      </li>
                    );
                  })}
                </ol>
              </div>
            );
          })}

          {/* Handoff from the organize pass to the verify pass. */}
          <span
            aria-hidden="true"
            className="absolute top-[68px] left-1/2 z-20 hidden -translate-x-1/2 bg-card p-0.5 lg:block"
          >
            <ChevronRight
              className="size-3 text-muted-foreground"
              strokeWidth={1.5}
            />
          </span>
        </div>

        {specs.length > 0 ? (
          <div className="mt-auto flex flex-1 flex-col pt-6">
            <p
              id={`${titleId}-spec-label`}
              className="font-mono text-[0.6875rem] leading-none tracking-[0.14em] text-muted-foreground uppercase"
            >
              Specification
            </p>
            <dl
              aria-labelledby={`${titleId}-spec-label`}
              className="mt-3 flex flex-1 flex-col divide-y divide-border border-t border-border"
            >
              {specs.map((spec, index) => {
                const Icon = specIcons[index] ?? FolderTree;

                return (
                  <div
                    key={spec.label}
                    className="flex min-h-12 flex-1 items-center gap-3 py-3"
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-4 shrink-0 text-link"
                      strokeWidth={1.5}
                    />
                    <dt className="font-mono text-[0.6875rem] leading-none tracking-[0.14em] text-muted-foreground uppercase">
                      {spec.label}
                    </dt>
                    <span
                      aria-hidden="true"
                      className="mx-1 h-px flex-1 bg-border"
                    />
                    <dd className="text-right text-[0.8125rem] leading-snug text-foreground">
                      {spec.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        ) : null}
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
