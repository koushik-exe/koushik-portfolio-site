import { prisma } from "@/lib/db";
import { readServerData } from "@/lib/server-errors";
import type { ProjectModel } from "@/generated/prisma/models";

/**
 * Phase 6: server-only read functions over the `Project` table. Public pages
 * read published rows only.
 */
export async function getPublishedProjects(): Promise<ProjectModel[]> {
  return readServerData("projects list", () =>
    prisma.project.findMany({
      where: { published: true },
      orderBy: { sortOrder: "asc" },
    }),
  );
}

/**
 * Phase 6: featured projects for the home page — published + featured rows,
 * `sortOrder` ascending (the home page shows featured rows in the same order).
 */
export async function getFeaturedProjects(): Promise<ProjectModel[]> {
  return readServerData("featured projects", () =>
    prisma.project.findMany({
      where: { published: true, featured: true },
      orderBy: { sortOrder: "asc" },
    }),
  );
}

/** Phase 6: one project by slug; public pages read published rows only. */
export async function getProjectBySlug(slug: string): Promise<ProjectModel | null> {
  return readServerData("project by slug", () =>
    prisma.project.findFirst({ where: { slug, published: true } }),
  );
}

/** Slugs for `generateStaticParams`; same public filter as the index. */
export async function getPublishedProjectSlugs(): Promise<string[]> {
  return readServerData("project slugs", async () => {
    const projects = await prisma.project.findMany({
      where: { published: true },
      select: { slug: true },
    });
    return projects.map((project) => project.slug);
  });
}
