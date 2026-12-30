"use client";

import { useState } from "react";

import { AnimatedContent } from "@/components/motion/animated-content";
import { projectsIntro } from "@/lib/projects";
import type { ProjectCardData } from "@/lib/project-tools";

import { FilterDock } from "./filter-dock";
import { ProjectBento } from "./project-bento";

export function ProjectsShowcase({
  projects,
}: {
  projects: readonly ProjectCardData[];
}) {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const tools = [...new Set(projects.flatMap((project) => project.tools))];
  const visibleCount =
    activeTool === null
      ? projects.length
      : projects.filter((project) => project.tools.includes(activeTool)).length;

  /** Clicking the active tool or chip clears the filter. */
  const selectTool = (tool: string) => {
    setActiveTool((current) => (current === tool ? null : tool));
  };

  return (
    <div className="flex flex-col gap-10">
      <header className="grid items-end gap-8 border-b border-border pb-10 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[0.6875rem] tracking-[0.16em] text-success uppercase">
              Personal builds · 01—
              {String(projects.length).padStart(2, "0")}
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-border" />
            <span className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase">
              Multi-page archive
            </span>
          </div>

          <h1
            id="projects-heading"
            className="font-heading text-4xl leading-[1.1] font-semibold tracking-[-0.02em] text-balance text-foreground sm:text-5xl"
          >
            Projects{" "}
            <span className="font-normal italic text-muted-foreground">
              index
            </span>
          </h1>

          <p className="max-w-[62ch] text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {projectsIntro}
          </p>
        </div>

        <div className="lg:col-span-6">
          <FilterDock
            tools={tools}
            projectsCount={projects.length}
            visibleCount={visibleCount}
            activeTool={activeTool}
            onChange={setActiveTool}
          />
        </div>
      </header>

      <p role="status" className="sr-only">
        Showing {visibleCount} of {projects.length} projects.
      </p>

      <div className="flex flex-col gap-8">
        {projects.map((project, index) => (
          <AnimatedContent
            key={project.slug}
            distance={16}
            blur={6}
            duration={0.4}
          >
            <ProjectBento
              project={project}
              index={index + 1}
              activeTool={activeTool}
              onFilter={selectTool}
            />
          </AnimatedContent>
        ))}
      </div>

      {visibleCount === 0 ? (
        <p className="text-base text-muted-foreground">
          No projects use that tool yet.
        </p>
      ) : null}
    </div>
  );
}
