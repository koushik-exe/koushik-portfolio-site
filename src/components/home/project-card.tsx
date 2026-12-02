import { ArrowRight } from "lucide-react";

import { BentoCard } from "@/components/home/bento-card";
import { Pipeline } from "@/components/home/pipeline";
import type { HomeProjectConfig } from "@/lib/home";
import type { ProjectModel } from "@/generated/prisma/models";

type ProjectCardProps = {
  project: ProjectModel;
  config: HomeProjectConfig;
};

/** One project as a single-anchor card with its real pipeline. */
export function ProjectCard({ project, config }: ProjectCardProps) {
  const titleId = `project-${project.slug}-title`;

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

        {config.details ? (
          <ul className="mt-4 grid gap-x-5 gap-y-2 border-t border-border pt-4 lg:grid-cols-2">
            {config.details.map((detail) => (
              <li
                key={detail}
                className="flex gap-2 text-[0.75rem] leading-snug text-foreground"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.4rem] size-1 shrink-0 bg-link"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <figure className="mt-5 border-t border-border pt-4">
        <figcaption className="flex items-baseline justify-between gap-3 font-mono text-[0.6875rem] tracking-[0.12em] text-muted-foreground uppercase">
          <span>{config.stageLabel}</span>
          <span className="shrink-0 tabular-nums">
            {config.stages.length} stages
          </span>
        </figcaption>
        <Pipeline
          stages={config.stages}
          descriptions={config.stageNotes}
          orientation={config.orientation}
        />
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
