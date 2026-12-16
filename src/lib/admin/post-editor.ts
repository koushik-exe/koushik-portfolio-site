/**
 * Pure helpers for the admin post editor (the "Interactive MDX Studio" screen).
 * The component keeps the rendering and Server Action wiring; slug generation,
 * tag editing, the required-field meter and the split-preview parser are
 * testable here without React, a database or a browser.
 */

export type EditorValues = {
  title: string;
  description: string;
  source: string;
};

/**
 * A URL slug from a title, matching the schema's lowercase-single-hyphen
 * pattern. Leading and trailing hyphens are stripped so a title that starts
 * with punctuation still produces a valid slug.
 */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** How many of the three required fields have content. */
export function requiredCount(values: EditorValues): number {
  return [
    values.title.trim() !== "",
    values.description.trim() !== "",
    values.source.trim() !== "",
  ].filter(Boolean).length;
}

/** Adds tags from a comma-separated or single value, case-insensitively unique. */
export function addTags(
  current: readonly string[],
  input: string,
): string[] {
  const additions = input
    .split(",")
    .map((tag) => tag.trim().replace(/\s+/g, " "))
    .filter(Boolean);

  const next = [...current];
  for (const tag of additions) {
    if (!next.some((item) => item.toLowerCase() === tag.toLowerCase())) {
      next.push(tag);
    }
  }
  return next;
}

/** Removes one tag, matching case-insensitively. */
export function removeTag(current: readonly string[], tag: string): string[] {
  return current.filter((item) => item.toLowerCase() !== tag.toLowerCase());
}

export type PreviewBlock =
  | { kind: "heading"; level: 2 | 3 | 4; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "quote"; text: string }
  | { kind: "code"; text: string }
  | {
      kind: "component";
      name: "DataTable" | "BarChart" | "LineChart";
      raw: string;
    };

type ComponentName = "DataTable" | "BarChart" | "LineChart";

function componentName(line: string): ComponentName | null {
  const match = /^<(DataTable|BarChart|LineChart)\b/.exec(line.trim());
  return (match?.[1] as ComponentName | undefined) ?? null;
}

/**
 * The insert helpers write a valid component skeleton with placeholder values,
 * never a measured result. The author replaces every figure before saving.
 */
export const COMPONENT_SNIPPETS = {
  datatable: `<DataTable
  caption="Table caption"
  note="Replace with your own figures."
  columns={[
    { key: "metric", label: "Metric" },
    { key: "value", label: "Value", align: "right" },
  ]}
  rows={[
    { metric: "First row", value: 0 },
    { metric: "Second row", value: 0 },
  ]}
/>`,
  barchart: `<BarChart
  title="Chart title"
  summary="What this chart shows, in one sentence."
  data={[
    { label: "Label A", value: 1 },
    { label: "Label B", value: 2 },
  ]}
  source="Where the numbers come from"
/>`,
  linechart: `<LineChart
  title="Chart title"
  summary="What this chart shows, in one sentence."
  labels={["Label A", "Label B", "Label C"]}
  series={[{ name: "Series", values: [1, 2, 3] }]}
  source="Where the numbers come from"
/>`,
} as const;

/**
 * A deliberately small Markdown parse for the split preview: headings,
 * paragraphs, flat lists, blockquotes, fenced code and the three custom
 * components. It never evaluates the JSX; a component becomes a labelled
 * placeholder, so the preview cannot invent chart data the author has not
 * written.
 */
export function previewBlocks(source: string): PreviewBlock[] {
  const blocks: PreviewBlock[] = [];
  const lines = source.replace(/\r\n/g, "\n").split("\n");

  let paragraph: string[] = [];
  let list: string[] = [];
  let quote: string[] = [];
  let code: string[] | null = null;

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      blocks.push({ kind: "paragraph", text: paragraph.join(" ") });
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list.length > 0) {
      blocks.push({ kind: "list", items: list });
      list = [];
    }
  };
  const flushQuote = () => {
    if (quote.length > 0) {
      blocks.push({ kind: "quote", text: quote.join(" ") });
      quote = [];
    }
  };
  const flushAll = () => {
    flushParagraph();
    flushList();
    flushQuote();
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const trimmed = line.trim();

    if (code !== null) {
      if (trimmed.startsWith("```")) {
        blocks.push({ kind: "code", text: code.join("\n") });
        code = null;
      } else {
        code.push(line);
      }
      continue;
    }

    if (trimmed.startsWith("```")) {
      flushAll();
      code = [];
      continue;
    }

    const component = componentName(line);
    if (component) {
      flushAll();
      // Keep the element's own text so the preview can render its values.
      const startLine = index;
      const closing = new RegExp(`</${component}\\s*>$`);
      if (!trimmed.endsWith("/>") && !closing.test(trimmed)) {
        while (index + 1 < lines.length) {
          index += 1;
          const end = lines[index].trim();
          if (end.endsWith("/>") || closing.test(end)) break;
        }
      }
      blocks.push({
        kind: "component",
        name: component,
        raw: lines.slice(startLine, index + 1).join("\n").trim(),
      });
      continue;
    }

    if (trimmed === "") {
      flushAll();
      continue;
    }

    const heading = /^(#{2,4})\s+(.*)$/.exec(trimmed);
    if (heading) {
      flushAll();
      const level = heading[1].length as 2 | 3 | 4;
      blocks.push({ kind: "heading", level, text: heading[2].trim() });
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      flushParagraph();
      flushQuote();
      list.push(trimmed.replace(/^[-*]\s+/, "").trim());
      continue;
    }

    if (trimmed.startsWith(">")) {
      flushParagraph();
      flushList();
      quote.push(trimmed.replace(/^>\s?/, "").trim());
      continue;
    }

    flushList();
    flushQuote();
    paragraph.push(trimmed);
  }

  if (code !== null) {
    blocks.push({ kind: "code", text: code.join("\n") });
  }
  flushAll();

  return blocks;
}
