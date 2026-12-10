import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FileFlowCaseStudy } from "@/components/projects/fileflow/fileflow-case-study";
import { N8nCaseStudy } from "@/components/projects/n8n/n8n-case-study";
import { ProjectDetail } from "@/components/projects/project-detail";
import { prisma } from "@/lib/db";
import { getProjectBySlug, getPublishedProjects } from "@/lib/data/projects";
import { createPageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export const revalidate = 300;

export async function generateStaticParams() {
  const projects = await prisma.project.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const slug = (await params).slug;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Page not found",
      robots: { index: false, follow: false },
    };
  }
  return createPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: PageProps) {
  const slug = (await params).slug;
  const project = await getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const isFileFlow = project.slug === "fileflow";
  const isN8n = project.slug === "n8n-ai-career-platform";
  const isExplanation = isFileFlow || isN8n;

  let previousProject: { slug: string; title: string } | null = null;
  let nextProject: { slug: string; title: string } | null = null;
  if (isExplanation) {
    const published = await getPublishedProjects();
    const index = published.findIndex((item) => item.slug === project.slug);
    const previous = index > 0 ? published[index - 1] : undefined;
    const next = index >= 0 ? published[index + 1] : undefined;
    previousProject = previous
      ? { slug: previous.slug, title: previous.title }
      : null;
    nextProject = next ? { slug: next.slug, title: next.title } : null;
  }

  return (
    <section
      aria-labelledby={`project-title-${project.slug}`}
      id={`project-section-${project.slug}`}
      className="border-t border-border"
    >
      <div
        className={
          isExplanation
            ? "mx-auto w-full max-w-content px-5 py-10 sm:px-8 sm:py-14 lg:px-12"
            : "mx-auto w-full max-w-content px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
        }
      >
        {/* DESIGN 9.6 breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase"
        >
          <ol className="flex items-center gap-3">
            <li>
              <Link
                href="/projects"
                className="inline-flex min-h-11 items-center hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Projects
              </Link>
            </li>
            <li aria-current="page" className="text-foreground">
              {project.title}
            </li>
          </ol>
        </nav>

        {isFileFlow ? (
          <FileFlowCaseStudy
            project={project}
            titleId={`project-title-${project.slug}`}
            nextProject={nextProject}
          />
        ) : isN8n ? (
          <N8nCaseStudy
            project={project}
            titleId={`project-title-${project.slug}`}
            previousProject={previousProject}
            nextProject={nextProject}
          />
        ) : (
          <ProjectDetail project={project} />
        )}
      </div>
    </section>
  );
}
