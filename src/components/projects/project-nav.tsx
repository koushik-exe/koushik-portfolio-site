import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

type NavProject = { slug: string; title: string };

/**
 * Bottom strip shared by the bespoke explanation pages. When a project has a
 * predecessor in the published order the left control points at it; otherwise
 * it falls back to the project index. Both neighbours are derived from
 * `sortOrder`, so the strip stays correct as the archive grows (DESIGN 15.6).
 */
export function ProjectNav({
  previousProject,
  nextProject,
  headingId,
}: {
  previousProject: NavProject | null;
  nextProject: NavProject | null;
  headingId: string;
}) {
  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center"
    >
      <div className="flex flex-col gap-1">
        <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
          Project navigation
        </span>
        <span id={headingId} className="font-heading text-xl text-foreground">
          Continue exploring personal builds
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {previousProject ? (
          <Link
            href={`/projects/${previousProject.slug}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-input bg-muted px-5 text-sm font-medium text-foreground transition-colors duration-150 ease-out hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Previous: {previousProject.title}
          </Link>
        ) : (
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-input bg-muted px-5 text-sm font-medium text-foreground transition-colors duration-150 ease-out hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            All projects
          </Link>
        )}

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            Next: {nextProject.title}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        ) : null}
      </div>
    </section>
  );
}
