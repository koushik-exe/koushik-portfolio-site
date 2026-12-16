/**
 * Reads the literal props of one MDX component element so the admin split
 * preview can render the real DataTable / BarChart / LineChart with the values
 * the author typed. Only literals are read; variables, function calls, spreads
 * and template strings return null, and the caller falls back to a labelled
 * placeholder instead of guessing.
 */
import type { BarChartDatum } from "@/components/blog/bar-chart";
import type { DataTableColumn } from "@/components/blog/data-table";
import type { LineChartSeries } from "@/components/blog/line-chart";

export type DataTablePreviewProps = {
  caption: string;
  columns: DataTableColumn[];
  rows: Array<Record<string, string | number>>;
  note?: string;
  source?: string;
};

export type BarChartPreviewProps = {
  title: string;
  summary: string;
  data: BarChartDatum[];
  unit?: string;
  xLabel?: string;
  yLabel?: string;
  source?: string;
  period?: string;
};

export type LineChartPreviewProps = {
  title: string;
  summary: string;
  labels: string[];
  series: LineChartSeries[];
  unit?: string;
  xLabel?: string;
  yLabel?: string;
  source?: string;
  period?: string;
};

export type ComponentPreview =
  | { name: "DataTable"; props: DataTablePreviewProps }
  | { name: "BarChart"; props: BarChartPreviewProps }
  | { name: "LineChart"; props: LineChartPreviewProps };

type Literal =
  | string
  | number
  | boolean
  | null
  | Literal[]
  | { [key: string]: Literal };

function isRecord(
  value: Literal | undefined,
): value is { [key: string]: Literal } {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: Literal | undefined): string | undefined {
  return typeof value === "string" && value.trim() !== "" ? value : undefined;
}

function asArray(value: Literal | undefined): Literal[] {
  return Array.isArray(value) ? value : [];
}

function asFiniteNumber(value: Literal | undefined): number | undefined {
  return typeof value === "number" && Number.isFinite(value)
    ? value
    : undefined;
}

function skipSpace(text: string, index: number): number {
  let next = index;
  while (next < text.length && /\s/.test(text[next])) next += 1;
  return next;
}

function parseString(
  text: string,
  index: number,
): { value: string; next: number } | null {
  const quote = text[index];
  if (quote !== '"' && quote !== "'") return null;

  let value = "";
  let next = index + 1;
  while (next < text.length) {
    const char = text[next];
    if (char === "\\") {
      const escaped = text[next + 1];
      if (escaped === undefined) return null;
      value += escaped === "n" ? "\n" : escaped === "t" ? "\t" : escaped;
      next += 2;
      continue;
    }
    if (char === quote) return { value, next: next + 1 };
    value += char;
    next += 1;
  }
  return null;
}

function parseValue(
  text: string,
  index: number,
): { value: Literal; next: number } | null {
  const start = skipSpace(text, index);
  const char = text[start];
  if (char === undefined) return null;
  if (char === '"' || char === "'") return parseString(text, start);
  if (char === "[") return parseArray(text, start);
  if (char === "{") return parseObject(text, start);

  const number = /^-?\d+(?:\.\d+)?/.exec(text.slice(start));
  if (number) {
    return { value: Number(number[0]), next: start + number[0].length };
  }

  const words: Array<[string, Literal]> = [
    ["true", true],
    ["false", false],
    ["null", null],
  ];
  for (const [word, value] of words) {
    if (!text.startsWith(word, start)) continue;
    const after = text[start + word.length];
    if (after === undefined || /[\s,\]}:]/.test(after)) {
      return { value, next: start + word.length };
    }
  }
  return null;
}

function parseArray(
  text: string,
  index: number,
): { value: Literal[]; next: number } | null {
  const value: Literal[] = [];
  let next = index + 1;

  while (next < text.length) {
    next = skipSpace(text, next);
    if (text[next] === "]") return { value, next: next + 1 };
    const item = parseValue(text, next);
    if (!item) return null;
    value.push(item.value);
    next = skipSpace(text, item.next);
    if (text[next] === ",") {
      next += 1;
      continue;
    }
    if (text[next] === "]") return { value, next: next + 1 };
    return null;
  }
  return null;
}

function parseObject(
  text: string,
  index: number,
): { value: { [key: string]: Literal }; next: number } | null {
  const value: { [key: string]: Literal } = {};
  let next = index + 1;

  while (next < text.length) {
    next = skipSpace(text, next);
    if (text[next] === "}") return { value, next: next + 1 };

    let key: string;
    if (text[next] === '"' || text[next] === "'") {
      const parsed = parseString(text, next);
      if (!parsed) return null;
      key = parsed.value;
      next = parsed.next;
    } else {
      const identifier = /^[A-Za-z_$][\w$]*/.exec(text.slice(next));
      if (!identifier) return null;
      key = identifier[0];
      next += key.length;
    }

    next = skipSpace(text, next);
    // Shorthand properties and spreads need a runtime value, so bail out.
    if (text[next] !== ":") return null;
    next = skipSpace(text, next + 1);

    const parsed = parseValue(text, next);
    if (!parsed) return null;
    value[key] = parsed.value;
    next = skipSpace(text, parsed.next);
    if (text[next] === ",") {
      next += 1;
      continue;
    }
    if (text[next] === "}") return { value, next: next + 1 };
    return null;
  }
  return null;
}

/** Reads `<Name attr="..." count={1} list={[...]} />` into plain literals. */
export function parseJsxAttributes(
  raw: string,
): { name: string; attrs: Record<string, Literal> } | null {
  const start = raw.indexOf("<");
  if (start === -1) return null;

  const name = /^[A-Za-z][\w.]*/.exec(raw.slice(start + 1));
  if (!name) return null;

  const attrs: Record<string, Literal> = {};
  let next = start + 1 + name[0].length;

  while (next < raw.length) {
    next = skipSpace(raw, next);
    if (raw.startsWith("/>", next) || raw[next] === ">") {
      return { name: name[0], attrs };
    }

    const attr = /^[A-Za-z_][\w-]*/.exec(raw.slice(next));
    if (!attr) return null;
    next += attr[0].length;

    const afterName = skipSpace(raw, next);
    if (raw[afterName] !== "=") {
      attrs[attr[0]] = true;
      next = afterName;
      continue;
    }

    const valueStart = skipSpace(raw, afterName + 1);
    const quote = raw[valueStart];
    if (quote === '"' || quote === "'") {
      const parsed = parseString(raw, valueStart);
      if (!parsed) return null;
      attrs[attr[0]] = parsed.value;
      next = parsed.next;
      continue;
    }
    if (raw[valueStart] !== "{") return null;

    const parsed = parseValue(raw, valueStart + 1);
    if (!parsed) return null;
    const close = skipSpace(raw, parsed.next);
    if (raw[close] !== "}") return null;
    attrs[attr[0]] = parsed.value;
    next = close + 1;
  }
  return null;
}

function readColumn(value: Literal): DataTableColumn | null {
  if (!isRecord(value)) return null;
  const key = asString(value.key);
  const label = asString(value.label);
  if (!key || !label) return null;
  if (value.align === "right") return { key, label, align: "right" };
  if (value.align === "left") return { key, label, align: "left" };
  return { key, label };
}

function readRow(value: Literal): Record<string, string | number> | null {
  if (!isRecord(value)) return null;
  const row: Record<string, string | number> = {};
  for (const [key, cell] of Object.entries(value)) {
    if (typeof cell !== "string" && typeof cell !== "number") return null;
    row[key] = cell;
  }
  return Object.keys(row).length > 0 ? row : null;
}

function readDatum(value: Literal): BarChartDatum | null {
  if (!isRecord(value)) return null;
  const label = asString(value.label);
  const count = asFiniteNumber(value.value);
  if (label === undefined || count === undefined) return null;
  return { label, value: count };
}

function readSeries(value: Literal, length: number): LineChartSeries | null {
  if (!isRecord(value)) return null;
  const name = asString(value.name);
  if (name === undefined) return null;
  const values = asArray(value.values).map((item) => asFiniteNumber(item));
  if (values.length !== length || values.some((item) => item === undefined)) {
    return null;
  }
  return { name, values: values as number[] };
}

/**
 * The typed preview payload, or null when a prop is not a readable literal.
 * A null result keeps the labelled placeholder so the editor never shows a
 * chart built from guessed values.
 */
export function previewComponent(raw: string): ComponentPreview | null {
  const parsed = parseJsxAttributes(raw);
  if (!parsed) return null;
  const { name, attrs } = parsed;

  if (name === "DataTable") {
    const caption = asString(attrs.caption);
    const columns = asArray(attrs.columns)
      .map(readColumn)
      .filter((column): column is DataTableColumn => column !== null);
    const rows = asArray(attrs.rows)
      .map(readRow)
      .filter((row): row is Record<string, string | number> => row !== null);
    if (!caption || columns.length === 0 || rows.length === 0) return null;
    return {
      name,
      props: {
        caption,
        columns,
        rows,
        note: asString(attrs.note),
        source: asString(attrs.source),
      },
    };
  }

  if (name === "BarChart") {
    const title = asString(attrs.title);
    const summary = asString(attrs.summary);
    const data = asArray(attrs.data)
      .map(readDatum)
      .filter((datum): datum is BarChartDatum => datum !== null);
    if (!title || !summary || data.length === 0) return null;
    return {
      name,
      props: {
        title,
        summary,
        data,
        unit: asString(attrs.unit),
        xLabel: asString(attrs.xLabel),
        yLabel: asString(attrs.yLabel),
        source: asString(attrs.source),
        period: asString(attrs.period),
      },
    };
  }

  if (name === "LineChart") {
    const title = asString(attrs.title);
    const summary = asString(attrs.summary);
    const labels = asArray(attrs.labels)
      .map(asString)
      .filter((label): label is string => label !== undefined);
    const series = asArray(attrs.series)
      .map((value) => readSeries(value, labels.length))
      .filter((entry): entry is LineChartSeries => entry !== null);
    if (!title || !summary || labels.length === 0 || series.length === 0) {
      return null;
    }
    return {
      name,
      props: {
        title,
        summary,
        labels,
        series,
        unit: asString(attrs.unit),
        xLabel: asString(attrs.xLabel),
        yLabel: asString(attrs.yLabel),
        source: asString(attrs.source),
        period: asString(attrs.period),
      },
    };
  }

  return null;
}
