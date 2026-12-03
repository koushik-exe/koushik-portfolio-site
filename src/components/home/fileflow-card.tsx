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
import type { HomeProjectConfig } from "@/lib/home";
import type { ProjectModel } from "@/generated/prisma/models";

type FileFlowCardProps = {
  project: ProjectModel;
  config: HomeProjectConfig;
};

/** The four real stages, in the published order. */
const stageIcons = [ScanLine, FolderTree, ShieldCheck, ScrollText] as const;

/** The same four mechanics, set as a spec rail above the diagram. */
const specIcons = [FolderTree, Fingerprint, ImageIcon, ScrollText] as const;

/**
 * FileFlow gets the richer project card: a spec rail and a two-phase system
 * diagram, not a plain list. Every label restates the published summary, the
 * ordered list is the text equivalent, and all connectors are decorative.
 * The generic card still serves n8n (DESIGN 25.7).
 */
export function FileFlowCard({ project, config }: FileFlowCardProps) {
  const titleId = `project-${project.slug}-title`;
  const phases = config.phases ?? [];
  const specs = config.specs ?? [];
  const phaseOffsets = phases.map((_, index) =>
    phases.slice(0, index).reduce((total, phase) => total + phase.stageCount, 0),
  );

  return (
    <BentoCard
      href={`/projects/${project.slug}`}
      ariaLabelledBy={titleId}
      className="gap-5"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-[0.6875rem] text-link tabular-nums">
          {config.index}
        </span>
        <span className="max-w-[70%] text-right font-mono text-[0.6875rem] leading-snug tracking-[0.06em] text-muted-foreground uppercase">
          <span className="block">{project.tools.join(" · ")}</span>
          <span className="block">{project.status.toLowerCase()}</span>
        </span>
      </div>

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

      {specs.length > 0 ? (
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border xl:grid-cols-4">
          {specs.map((spec, index) => {
            const Icon = specIcons[index] ?? FolderTree;

            return (
              <div
                key={spec.label}
                className="flex min-w-0 flex-col gap-2 bg-card p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <dt className="truncate font-mono text-[0.6875rem] leading-none tracking-[0.14em] text-muted-foreground uppercase">
                    {spec.label}
                  </dt>
                  <Icon
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground"
                    strokeWidth={1.5}
                  />
                </div>
                <dd className="text-[0.8125rem] leading-snug text-foreground">
                  {spec.value}
                </dd>
              </div>
            );
          })}
        </dl>
      ) : null}

      <figure>
        <figcaption className="flex items-baseline justify-between gap-3 font-mono text-[0.6875rem] tracking-[0.12em] text-muted-foreground uppercase">
          <span>{config.stageLabel}</span>
          <span className="shrink-0 tabular-nums">
            {config.stages.length} stages
          </span>
        </figcaption>

        <div className="mt-4 grid gap-6 lg:grid-cols-2 lg:gap-0">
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
                <div className="flex items-center gap-2.5 border-b border-border pb-2">
                  <span className="font-mono text-[0.6875rem] leading-none text-link tabular-nums">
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
                  className="relative mt-4 grid grid-cols-2 gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-[18px] right-[25%] left-[25%] h-px bg-diagram"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 left-1/2 z-10 -translate-x-1/2 bg-card p-0.5"
                  >
                    <ChevronRight className="size-3 text-muted-foreground" />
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
                          className="relative z-10 flex size-9 items-center justify-center rounded-full border border-diagram bg-card text-link"
                        >
                          <Icon className="size-4" strokeWidth={1.5} />
                        </span>
                        <span className="mt-2 flex items-baseline justify-center gap-1.5">
                          <span className="font-mono text-[0.6875rem] leading-none text-link tabular-nums">
                            {String(listOffset + index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[0.8125rem] leading-snug text-foreground">
                            {stage}
                          </span>
                        </span>
                        {phaseNotes?.[index] ? (
                          <span className="mt-1 max-w-[18ch] text-[0.6875rem] leading-snug text-pretty text-muted-foreground">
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
        </div>
      </figure>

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
