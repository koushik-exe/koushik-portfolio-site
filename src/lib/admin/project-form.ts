/**
 * Pure helpers for the admin project editor (DESIGN 17.4). The form component
 * keeps only rendering and React Hook Form wiring; slug generation, counters
 * and readiness are testable here.
 */

export const REQUIRED_PROJECT_FIELDS = 4;

export type ProjectReadinessInput = {
  title: string;
  slug: string;
  summary: string;
  result: string;
  repository: string;
  live: string;
  published: boolean;
};

export type ProjectReadinessStep = {
  number: string;
  label: string;
  done: boolean;
};

export type ProjectReadiness = {
  filled: number;
  total: number;
  steps: ProjectReadinessStep[];
};

/** "Revenue Forecasting Pipeline" -> "revenue-forecasting-pipeline" */
export function slugifyProjectTitle(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function countWords(value: string): number {
  const trimmed = value.trim();
  return trimmed === "" ? 0 : trimmed.split(/\s+/).length;
}

/**
 * The four required fields drive the bar. The three step dots follow the
 * section headings, not the required list, so a filled optional link or a
 * published row still registers as progress.
 */
export function projectReadiness(
  values: ProjectReadinessInput,
): ProjectReadiness {
  const required = [values.title, values.slug, values.summary, values.result];
  const filled = required.filter((value) => value.trim() !== "").length;
  return {
    filled,
    total: REQUIRED_PROJECT_FIELDS,
    steps: [
      {
        number: "01",
        label: "Core Identity",
        done: values.title.trim() !== "" && values.slug.trim() !== "",
      },
      {
        number: "02",
        label: "Narrative",
        done: values.summary.trim() !== "" && values.result.trim() !== "",
      },
      {
        number: "03",
        label: "Links & Publish",
        done:
          values.repository.trim() !== "" ||
          values.live.trim() !== "" ||
          values.published,
      },
    ],
  };
}
