import { ArrowUpRight } from "lucide-react";

import type { ProjectModel } from "@/generated/prisma/models";

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-y-2 border-t border-border py-2 lg:grid-cols-3">
      <dt className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="text-base leading-relaxed text-foreground lg:col-start-2">
        {value}
      </dd>
    </div>
  );
}

function Section({
  children,
  className,
  labelledBy,
}: {
  children: React.ReactNode;
  className?: string;
  labelledBy: string;
}) {
  return (
    <section aria-labelledby={labelledBy} className={className}>
      {children}
    </section>
  );
}

/**
 * The generic project body (DESIGN 15.2), unchanged for projects that do not
 * have a bespoke explanation page.
 */
export function ProjectDetail({ project }: { project: ProjectModel }) {
  const links = [project.repository, project.live].filter(
    (link): link is string => Boolean(link),
  );

  return (
    <>
      <h1
        id={`project-title-${project.slug}`}
        className="mt-4 font-heading text-4xl leading-[1.1] font-semibold tracking-[-0.02em] text-balance text-foreground sm:text-5xl"
      >
        {project.title}
      </h1>

      <dl className="mt-8">
        {project.type ? <MetaRow label="Type" value={project.type} /> : null}
        <MetaRow label="Status" value={project.status} />
        <MetaRow label="Tools" value={project.tools.join(", ")} />
        {links.length > 0 ? (
          <MetaRow
            label="Links"
            value={links
              .map((link) => {
                const isLive = link === project.live;
                const label = isLive ? "Live" : "Repository";
                return `${label}: ${link}`;
              })
              .join(" ")}
          />
        ) : null}
      </dl>

      <Section labelledBy="summary" className="mt-12 border-t border-border pt-6">
        <h2
          id="summary"
          className="font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.015em] text-balance"
        >
          Summary
        </h2>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-pretty text-foreground">
          {project.summary}
        </p>
      </Section>

      {project.problem ? (
        <Section labelledBy="problem" className="mt-12 border-t border-border pt-6">
          <h2
            id="problem"
            className="font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.015em] text-balance"
          >
            Problem
          </h2>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-pretty text-muted-foreground">
            {project.problem}
          </p>
        </Section>
      ) : null}

      {project.approach ? (
        <Section labelledBy="approach" className="mt-12 border-t border-border pt-6">
          <h2
            id="approach"
            className="font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.015em] text-balance"
          >
            Approach
          </h2>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-pretty text-muted-foreground">
            {project.approach}
          </p>
        </Section>
      ) : null}

      {project.tools.length > 0 ? (
        <Section labelledBy="tools" className="mt-12 border-t border-border pt-6">
          <h2
            id="tools"
            className="font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.015em] text-balance"
          >
            Tools
          </h2>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-pretty text-muted-foreground">
            {project.tools.join(", ")}
          </p>
        </Section>
      ) : null}

      <Section labelledBy="result" className="mt-12 border-t border-border pt-6">
        <h2
          id="result"
          className="font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.015em] text-balance"
        >
          Result
        </h2>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-pretty text-muted-foreground">
          {project.result}
        </p>
      </Section>

      {project.learned ? (
        <Section labelledBy="learned" className="mt-12 border-t border-border pt-6">
          <h2
            id="learned"
            className="font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.015em] text-balance"
          >
            What I learned
          </h2>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-pretty text-muted-foreground">
            {project.learned}
          </p>
        </Section>
      ) : null}

      {links.length > 0 ? (
        <Section labelledBy="links" className="mt-12 border-t border-border pt-6">
          <h2
            id="links"
            className="font-heading text-3xl leading-[1.15] font-semibold tracking-[-0.015em] text-balance"
          >
            Links
          </h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-base text-muted-foreground">
            {project.repository ? (
              <li>
                Repository:{" "}
                <a
                  href={project.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link underline hover:text-link-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {project.repository}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </li>
            ) : null}
            {project.live ? (
              <li>
                Live:{" "}
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link underline hover:text-link-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {project.live}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </li>
            ) : null}
          </ul>
        </Section>
      ) : null}
    </>
  );
}
