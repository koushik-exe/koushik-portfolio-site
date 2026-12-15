import { describe, expect, it } from "vitest";

import {
  countWords,
  projectReadiness,
  slugifyProjectTitle,
  type ProjectReadinessInput,
} from "@/lib/admin/project-form";

describe("slugifyProjectTitle", () => {
  it("lowercases and joins words with single hyphens", () => {
    expect(slugifyProjectTitle("Revenue Forecasting Pipeline")).toBe(
      "revenue-forecasting-pipeline",
    );
  });

  it("drops punctuation around and inside the slug", () => {
    expect(slugifyProjectTitle("  SQL & Excel: Q4 Review!  ")).toBe(
      "sql-excel-q4-review",
    );
  });

  it("collapses runs of spaces and hyphens", () => {
    expect(slugifyProjectTitle("n8n -- AI   Platform")).toBe(
      "n8n-ai-platform",
    );
  });

  it("caps the slug at 80 characters", () => {
    expect(slugifyProjectTitle("a".repeat(120))).toHaveLength(80);
  });

  it("returns an empty string when nothing usable remains", () => {
    expect(slugifyProjectTitle("!!!")).toBe("");
  });
});

describe("countWords", () => {
  it("returns 0 for blank text", () => {
    expect(countWords("   ")).toBe(0);
  });

  it("ignores extra whitespace", () => {
    expect(countWords("  one  two\nthree ")).toBe(3);
  });
});

const empty: ProjectReadinessInput = {
  title: "",
  slug: "",
  summary: "",
  result: "",
  repository: "",
  live: "",
  published: false,
};

describe("projectReadiness", () => {
  it("starts at 0/4 with every step open", () => {
    const readiness = projectReadiness(empty);
    expect(readiness.filled).toBe(0);
    expect(readiness.total).toBe(4);
    expect(readiness.steps.map((step) => step.done)).toEqual([
      false,
      false,
      false,
    ]);
  });

  it("counts only the four required fields in the bar", () => {
    const readiness = projectReadiness({
      ...empty,
      title: "FileFlow",
      slug: "fileflow",
      repository: "https://github.com/example/fileflow",
    });
    expect(readiness.filled).toBe(2);
    expect(readiness.steps[0].done).toBe(true);
    expect(readiness.steps[1].done).toBe(false);
    expect(readiness.steps[2].done).toBe(true);
  });

  it("completes the narrative step only with both summary and result", () => {
    expect(
      projectReadiness({ ...empty, summary: "A summary" }).steps[1].done,
    ).toBe(false);
    expect(
      projectReadiness({ ...empty, summary: "A summary", result: "A result" })
        .steps[1].done,
    ).toBe(true);
  });

  it("registers publish as progress on the last step", () => {
    expect(projectReadiness({ ...empty, published: true }).steps[2].done).toBe(
      true,
    );
  });
});
