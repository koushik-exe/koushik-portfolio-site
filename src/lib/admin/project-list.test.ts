import { describe, expect, it } from "vitest";

import { filterProjects, sortProjects, type ListableProject } from "@/lib/admin/project-list";

const projects: ListableProject[] = [
  {
    id: 2,
    title: "FileFlow",
    slug: "fileflow",
    published: true,
    featured: true,
    sortOrder: 0,
  },
  {
    id: 1,
    title: "n8n AI Career Platform v2",
    slug: "n8n-ai-career-platform",
    published: true,
    featured: false,
    sortOrder: 1,
  },
  {
    id: 3,
    title: "Excel Sales Review",
    slug: "excel-sales-review",
    published: false,
    featured: false,
    sortOrder: 2,
  },
];

describe("filterProjects", () => {
  it("returns every project for an empty query and the all filter", () => {
    expect(filterProjects(projects, "  ", "all")).toHaveLength(3);
  });

  it("matches the title or slug, case-insensitively", () => {
    expect(filterProjects(projects, "FILE", "all").map((p) => p.id)).toEqual([2]);
    expect(filterProjects(projects, "career", "all").map((p) => p.id)).toEqual([1]);
    expect(filterProjects(projects, "excel-sales", "all").map((p) => p.id)).toEqual([3]);
  });

  it("combines the query with the published and featured filters", () => {
    expect(filterProjects(projects, "", "published").map((p) => p.id)).toEqual([
      2, 1,
    ]);
    expect(filterProjects(projects, "", "featured").map((p) => p.id)).toEqual([2]);
    expect(filterProjects(projects, "n8n", "featured")).toEqual([]);
  });
});

describe("sortProjects", () => {
  it("sorts by sortOrder and falls back to the id", () => {
    expect(sortProjects(projects, true).map((p) => p.id)).toEqual([2, 1, 3]);
  });

  it("reverses the order without mutating the input", () => {
    const copy = [...projects];
    expect(sortProjects(projects, false).map((p) => p.id)).toEqual([3, 1, 2]);
    expect(projects).toEqual(copy);
  });
});
