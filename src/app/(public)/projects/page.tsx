import { ProjectsShowcase } from "@/components/projects/projects-showcase";
import { getPublishedProjects } from "@/lib/data/projects";
import type { ProjectCardData } from "@/lib/project-tools";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Projects",
  description:
    "Personal projects by Koushik C: FileFlow file automation, an n8n AI career platform, and the earlier portfolio site, with tools and lessons for each.",
  path: "/projects",
});

export default async function Projects() {
  const projects = await getPublishedProjects();

  const cards: ProjectCardData[] = projects.map((project) => ({
    slug: project.slug,
    title: project.title,
    summary: project.summary,
    tools: [...project.tools],
    status: project.status,
    live: project.live,
    repository: project.repository,
  }));

  return (
    <section
      aria-labelledby="projects-heading"
      id="projects"
      className="border-t border-border"
    >
      <div className="mx-auto w-full max-w-content px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <ProjectsShowcase projects={cards} />
      </div>
    </section>
  );
}
