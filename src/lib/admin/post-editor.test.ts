import { describe, expect, it } from "vitest";

import {
  addTags,
  previewBlocks,
  removeTag,
  requiredCount,
  slugify,
} from "@/lib/admin/post-editor";

describe("slugify", () => {
  it("turns a title into a lowercase hyphenated slug", () => {
    expect(slugify("Optimizing SQL Window Functions")).toBe(
      "optimizing-sql-window-functions",
    );
  });

  it("drops punctuation and collapses runs of separators", () => {
    expect(slugify("  Excel: a cleaner — sales review!  ")).toBe(
      "excel-a-cleaner-sales-review",
    );
  });

  it("never leaves a leading or trailing hyphen", () => {
    expect(slugify("— Window functions —")).toBe("window-functions");
    expect(slugify("...")).toBe("");
  });
});

describe("requiredCount", () => {
  it("counts only fields with content", () => {
    expect(requiredCount({ title: "", description: "", source: "" })).toBe(0);
    expect(
      requiredCount({ title: "A title", description: "  ", source: "## Hi" }),
    ).toBe(2);
    expect(
      requiredCount({
        title: "A title",
        description: "A description.",
        source: "## Hi",
      }),
    ).toBe(3);
  });
});

describe("tag editing", () => {
  it("adds comma-separated tags and trims them", () => {
    expect(addTags(["SQL"], " Excel , Python ")).toEqual([
      "SQL",
      "Excel",
      "Python",
    ]);
  });

  it("ignores duplicates in any case", () => {
    expect(addTags(["SQL", "Excel"], "sql,EXCEL,Python")).toEqual([
      "SQL",
      "Excel",
      "Python",
    ]);
  });

  it("removes a tag case-insensitively", () => {
    expect(removeTag(["SQL", "Excel"], "excel")).toEqual(["SQL"]);
  });

  it("leaves the original array untouched", () => {
    const tags = ["SQL"];
    addTags(tags, "Excel");
    removeTag(tags, "SQL");
    expect(tags).toEqual(["SQL"]);
  });
});

describe("previewBlocks", () => {
  it("groups paragraphs and headings", () => {
    expect(previewBlocks("## Intro\n\nFirst line\nsecond line.\n\n### Detail")).toEqual(
      [
        { kind: "heading", level: 2, text: "Intro" },
        { kind: "paragraph", text: "First line second line." },
        { kind: "heading", level: 3, text: "Detail" },
      ],
    );
  });

  it("reads flat lists and blockquotes", () => {
    expect(previewBlocks("- one\n- two\n\n> quoted")).toEqual([
      { kind: "list", items: ["one", "two"] },
      { kind: "quote", text: "quoted" },
    ]);
  });

  it("keeps fenced code intact and out of paragraphs", () => {
    expect(previewBlocks("Text\n\n```sql\nselect 1;\nselect 2;\n```")).toEqual([
      { kind: "paragraph", text: "Text" },
      { kind: "code", text: "select 1;\nselect 2;" },
    ]);
  });

  it("keeps a custom component's own text, skipping its props", () => {
    expect(
      previewBlocks(
        '<BarChart\n  title="Chart title"\n  data={[{ label: "A", value: 1 }]}\n/>\n\nAfter',
      ),
    ).toEqual([
      {
        kind: "component",
        name: "BarChart",
        raw: '<BarChart\n  title="Chart title"\n  data={[{ label: "A", value: 1 }]}\n/>',
      },
      { kind: "paragraph", text: "After" },
    ]);
  });

  it("returns nothing for an empty source", () => {
    expect(previewBlocks("   \n\n ")).toEqual([]);
  });
});
