import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { AboutSectionHeader } from "@/components/about/section-header";
import { AnimatedContent } from "@/components/motion/animated-content";
import { aboutProjects, aboutLinks } from "@/lib/about";

/**
 * Python and automation work. Each card is one link to its published case
 * study; results are described only as far as PROFILE.md states them.
 */
export function AboutProjects() {
  return (
    <section
      aria-labelledby="about-projects-heading"
      className="border-t border-border py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        <AboutSectionHeader
          id="about-projects-heading"
          index="04"
          label="Selected work"
          title="Automation built to be used"
          intro="Small Python and workflow tools that make a repeated manual task repeatable: file organisation, duplicate detection and a job-search pipeline."
        >
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium text-link transition-colors duration-150 ease-out hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            All projects
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </AboutSectionHeader>

        <AnimatedContent
          as="ul"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12"
          distance={16}
          blur={6}
          duration={0.4}
          stagger={0.06}
          staggerFrom="start"
        >
          {aboutProjects.map((project) => (
            <li key={project.title} className="min-w-0">
              <Link
                href={`/projects/${project.slug}`}
                className={
                  project.ink
                    ? "about-bento-card about-bento-card--ink group/project flex h-full flex-col p-5 transition-colors duration-200 ease-out hover:border-white/30 focus-visible:ring-2 focus-visible:ring-[var(--blue-200)] focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-6"
                    : "about-bento-card group/project flex h-full flex-col p-5 transition-colors duration-200 ease-out hover:border-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-6"
                }
              >
                <span className="relative z-10 flex h-full flex-col gap-4">
                  <span className="flex items-center justify-between gap-3">
                    <span
                      className={
                        project.ink
                          ? "flex items-center gap-2 font-mono text-[0.6875rem] leading-none tracking-[0.16em] text-[var(--slate-300)] tabular-nums"
                          : "flex items-center gap-2 font-mono text-[0.6875rem] leading-none tracking-[0.16em] text-muted-foreground tabular-nums"
                      }
                    >
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full"
                        style={{ backgroundColor: project.accent }}
                      />
                      {project.index} / {project.kicker}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className={
                        project.ink
                          ? "size-4 text-[var(--blue-200)] transition-transform duration-150 ease-out group-hover/project:translate-x-0.5"
                          : "size-4 text-link transition-transform duration-150 ease-out group-hover/project:translate-x-0.5"
                      }
                    />
                  </span>

                  <span
                    className={
                      project.ink
                        ? "font-heading text-2xl leading-tight font-semibold tracking-[-0.02em] text-[var(--paper-50)]"
                        : "font-heading text-2xl leading-tight font-semibold tracking-[-0.02em] text-foreground"
                    }
                  >
                    {project.title}
                  </span>

                  <span
                    className={
                      project.ink
                        ? "text-[0.875rem] leading-relaxed text-pretty text-[var(--slate-300)]"
                        : "text-[0.875rem] leading-relaxed text-pretty text-muted-foreground"
                    }
                  >
                    {project.description}
                  </span>

                  <span className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
                    <span
                      className={
                        project.ink
                          ? "font-mono text-[0.6875rem] leading-none tracking-[0.08em] text-[var(--slate-300)] uppercase"
                          : "font-mono text-[0.6875rem] leading-none tracking-[0.08em] text-muted-foreground uppercase"
                      }
                    >
                      {project.stepLabel}
                    </span>
                    <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1.5">
                      {project.steps.map((step, index) => (
                        <span
                          key={step}
                          className={
                            project.ink
                              ? "inline-flex items-center gap-1.5 font-mono text-xs leading-none text-[var(--paper-50)]"
                              : "inline-flex items-center gap-1.5 font-mono text-xs leading-none text-foreground"
                          }
                        >
                          {index > 0 ? (
                            <span
                              aria-hidden="true"
                              className={
                                project.ink
                                  ? "text-[var(--slate-300)]"
                                  : "text-muted-foreground"
                              }
                            >
                              →
                            </span>
                          ) : null}
                          {step}
                        </span>
                      ))}
                    </span>
                  </span>

                  <span
                    className={
                      project.ink
                        ? "inline-flex items-center gap-1.5 text-sm font-medium text-[var(--blue-200)]"
                        : "inline-flex items-center gap-1.5 text-sm font-medium text-link"
                    }
                  >
                    Read the case study
                    <span className="sr-only">: {project.title}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </AnimatedContent>

        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.6875rem] leading-relaxed text-muted-foreground">
          <span>More Python practice projects on</span>
          <a
            href={aboutLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 rounded-md text-link transition-colors duration-150 ease-out hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            GitHub
            <ArrowUpRight aria-hidden="true" className="size-3" />
          </a>
          <span aria-hidden="true">·</span>
          <span>{aboutLinks.location}</span>
        </p>
      </div>
    </section>
  );
}
