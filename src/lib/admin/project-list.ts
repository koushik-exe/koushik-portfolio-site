export type ProjectFilter = "all" | "published" | "featured";

export type ListableProject = {
  id: number;
  title: string;
  slug: string;
  published: boolean;
  featured: boolean;
  sortOrder: number;
};

export type WorkspaceProject = ListableProject & {
  status: string;
  tools: string[];
};

/**
 * The admin projects workspace filters in the browser. Kept as pure functions
 * so the search and sort rules are testable without a database.
 */
export function filterProjects<T extends ListableProject>(
  projects: readonly T[],
  query: string,
  filter: ProjectFilter,
): T[] {
  const needle = query.trim().toLowerCase();
  return projects.filter((project) => {
    if (filter === "published" && !project.published) return false;
    if (filter === "featured" && !project.featured) return false;
    if (needle === "") return true;
    return (
      project.title.toLowerCase().includes(needle) ||
      project.slug.toLowerCase().includes(needle)
    );
  });
}

export function sortProjects<T extends ListableProject>(
  projects: readonly T[],
  ascending: boolean,
): T[] {
  return [...projects].sort((a, b) => {
    const byOrder = a.sortOrder - b.sortOrder || a.id - b.id;
    return ascending ? byOrder : -byOrder;
  });
}
