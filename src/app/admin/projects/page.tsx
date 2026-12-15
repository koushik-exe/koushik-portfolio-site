import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";

import { ProjectsWorkspace } from "@/components/admin/projects-workspace";
import { getAdminProjects } from "@/lib/data/admin";

export const metadata: Metadata = {
  title: "Projects | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminProjectsPage() {
  const projects = await getAdminProjects();

  return (
    <div className="mx-auto w-full max-w-content">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight">
            Projects
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Published projects appear on the public site.
          </p>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex h-11 w-fit items-center gap-2 rounded-lg bg-link px-4 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-[var(--link-hover)]"
        >
          <Plus aria-hidden="true" className="size-4" />
          New project
        </Link>
      </div>

      <ProjectsWorkspace
        projects={projects.map((project) => ({
          id: project.id,
          title: project.title,
          slug: project.slug,
          status: project.status,
          tools: project.tools,
          published: project.published,
          featured: project.featured,
          sortOrder: project.sortOrder,
        }))}
      />
    </div>
  );
}
