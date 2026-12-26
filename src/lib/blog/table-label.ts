import * as React from "react";

/**
 * The MDX component map overrides the table element and its children, so the
 * React elements passed to the `table` override carry our own function
 * components in `type` rather than the plain `th`/`caption` tag names. Those
 * overrides are tagged with this symbol so the accessible-name helper can
 * recognise them without relying on minified function names.
 */
export const TABLE_PART = Symbol("mdx-table-part");

export type TablePartKind =
  | "caption"
  | "thead"
  | "tbody"
  | "tr"
  | "th"
  | "td";

type TaggedComponent = {
  [TABLE_PART]?: TablePartKind;
};

const STRING_PARTS: readonly string[] = [
  "caption",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
];

type ElementWithChildren = React.ReactElement<{
  children?: React.ReactNode;
}>;

/** Tag an MDX element override so it can be identified inside table children. */
export function markTablePart<T extends (...args: never[]) => unknown>(
  component: T,
  part: TablePartKind,
): T {
  (component as T & TaggedComponent)[TABLE_PART] = part;
  return component;
}

function partKind(type: unknown): TablePartKind | null {
  if (typeof type === "string") {
    return STRING_PARTS.includes(type) ? (type as TablePartKind) : null;
  }
  if (
    typeof type === "function" ||
    (typeof type === "object" && type !== null)
  ) {
    return (type as TaggedComponent)[TABLE_PART] ?? null;
  }
  return null;
}

/** Flatten the text content of a React node (the same rule code blocks use). */
export function textFromChildren(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (typeof children === "number") return String(children);
  if (Array.isArray(children)) {
    return children.map((child) => textFromChildren(child)).join("");
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(children)) {
    return textFromChildren(children.props.children);
  }
  return "";
}

function normalizeText(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function visitElements(
  node: React.ReactNode,
  visit: (kind: TablePartKind, element: ElementWithChildren) => boolean,
): boolean {
  if (Array.isArray(node)) {
    for (const child of node) {
      if (visitElements(child, visit)) return true;
    }
    return false;
  }
  if (!React.isValidElement<{ children?: React.ReactNode }>(node)) return false;
  const kind = partKind(node.type);
  if (kind && visit(kind, node)) return true;
  return visitElements(node.props.children, visit);
}

function collectRowHeaders(row: ElementWithChildren): string[] {
  const headers: string[] = [];
  visitElements(row.props.children, (kind, element) => {
    if (kind === "th") {
      const text = normalizeText(textFromChildren(element.props.children));
      if (text) headers.push(text);
    }
    return false;
  });
  return headers;
}

/**
 * Derive a descriptive accessible name for a Markdown table's scroll region:
 * its caption when one exists, otherwise its header cells, otherwise the
 * generic fallback. Never uses body cell contents, which can be private or
 * noisy.
 */
export function deriveTableLabel(
  children: React.ReactNode,
  fallback = "Data table",
): string {
  let caption = "";
  visitElements(children, (kind, element) => {
    if (kind === "caption") {
      caption = normalizeText(textFromChildren(element.props.children));
      return caption.length > 0;
    }
    return false;
  });
  if (caption) return caption;

  let headers: string[] = [];

  // Prefer the first row inside thead.
  visitElements(children, (kind, element) => {
    if (kind === "thead") {
      visitElements(element.props.children, (innerKind, inner) => {
        if (innerKind === "tr") {
          const found = collectRowHeaders(inner);
          if (found.length > 0) {
            headers = found;
            return true;
          }
        }
        return false;
      });
      return headers.length > 0;
    }
    return false;
  });

  // Tables without a thead can still expose a header row.
  if (headers.length === 0) {
    visitElements(children, (kind, element) => {
      if (kind === "tr") {
        const found = collectRowHeaders(element);
        if (found.length > 0) {
          headers = found;
          return true;
        }
      }
      return false;
    });
  }

  return headers.length > 0 ? headers.join(", ") : fallback;
}
