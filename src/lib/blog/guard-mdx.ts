import type { Root } from "mdast";

export const MDX_COMPONENTS = ["DataTable", "BarChart", "LineChart"] as const;

type MdxComponentName = (typeof MDX_COMPONENTS)[number];

const ALLOWED_COMPONENTS = new Set<string>(MDX_COMPONENTS);

/**
 * Component props that authors may set. Unknown props (event handlers,
 * `dangerouslySetInnerHTML`, `className`, etc.) are rejected so MDX can never
 * smuggle arbitrary attributes into the rendered React tree.
 */
const ALLOWED_PROPS: Record<MdxComponentName, ReadonlySet<string>> = {
  DataTable: new Set([
    "caption",
    "columns",
    "rows",
    "source",
    "note",
    "compact",
  ]),
  BarChart: new Set([
    "title",
    "summary",
    "data",
    "unit",
    "xLabel",
    "yLabel",
    "source",
    "period",
    "animate",
  ]),
  LineChart: new Set([
    "title",
    "summary",
    "labels",
    "series",
    "unit",
    "xLabel",
    "yLabel",
    "source",
    "period",
    "animate",
  ]),
};

const BOOLEAN_SHORTHAND_PROPS = new Set(["compact", "animate"]);
const FORBIDDEN_OBJECT_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const MAX_STATIC_LITERAL_DEPTH = 20;

type EstreeNode = {
  type: string;
  [key: string]: unknown;
};

type AnyNode = {
  type: string;
  name?: string | null;
  depth?: number;
  value?: string;
  attributes?: AnyNode[];
  data?: {
    estree?: {
      body?: unknown[];
    };
  };
  children?: AnyNode[];
};

export class MdxAuthoringError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MdxAuthoringError";
  }
}

function isCommentExpression(value?: string): boolean {
  if (value === undefined) return false;
  const trimmed = value.trim();
  if (trimmed.length < 4 || !trimmed.startsWith("/*") || !trimmed.endsWith("*/")) {
    return false;
  }
  const inner = trimmed.slice(2, -2);
  // A real block comment cannot contain a closing delimiter (or a nested
  // opener). This rejects payloads such as `{/* */ process.env.SECRET /* */}`.
  return !inner.includes("*/") && !inner.includes("/*");
}

function staticLiteralError(component: string, prop: string): MdxAuthoringError {
  return new MdxAuthoringError(
    `JSX prop "${prop}" on <${component}> must be a static literal value. Expressions and code are not allowed.`,
  );
}

function isNumberLiteral(node: unknown): boolean {
  if (!node || typeof node !== "object") return false;
  const candidate = node as EstreeNode;
  return (
    candidate.type === "Literal" &&
    typeof candidate.value === "number" &&
    Number.isFinite(candidate.value)
  );
}

/**
 * Accepts only plain JSON-like literals that are safe to evaluate on the
 * server: strings, numbers, booleans, null, finite negative/positive number
 * unary literals, arrays of literals and plain objects with literal values.
 * Any identifier, member access, call, template literal, arrow function,
 * spread, conditional or other executable expression is rejected.
 */
function isStaticLiteral(node: unknown, depth = 0): boolean {
  if (depth > MAX_STATIC_LITERAL_DEPTH) return false;
  if (!node || typeof node !== "object") return false;
  const candidate = node as EstreeNode;

  switch (candidate.type) {
    case "Literal":
      return (
        typeof candidate.value === "string" ||
        typeof candidate.value === "number" ||
        typeof candidate.value === "boolean" ||
        candidate.value === null
      );
    case "UnaryExpression":
      return (
        (candidate.operator === "-" || candidate.operator === "+") &&
        candidate.prefix === true &&
        isNumberLiteral(candidate.argument)
      );
    case "ArrayExpression": {
      const elements = candidate.elements;
      if (!Array.isArray(elements)) return false;
      return elements.every(
        (element) => element !== null && isStaticLiteral(element, depth + 1),
      );
    }
    case "ObjectExpression": {
      const properties = candidate.properties;
      if (!Array.isArray(properties)) return false;
      return properties.every((property) => {
        if (!property || typeof property !== "object") return false;
        const entry = property as EstreeNode;
        if (
          entry.type !== "Property" ||
          entry.kind !== "init" ||
          entry.method === true ||
          entry.computed === true ||
          entry.shorthand === true
        ) {
          return false;
        }
        const key = entry.key as EstreeNode | undefined;
        let keyName: string;
        if (key?.type === "Identifier" && typeof key.name === "string") {
          keyName = key.name;
        } else if (key?.type === "Literal" && typeof key.value === "string") {
          keyName = key.value;
        } else {
          return false;
        }
        if (FORBIDDEN_OBJECT_KEYS.has(keyName)) return false;
        return isStaticLiteral(entry.value, depth + 1);
      });
    }
    default:
      return false;
  }
}

function validateAttribute(
  component: MdxComponentName,
  attribute: AnyNode,
): void {
  if (attribute.type === "mdxJsxExpressionAttribute") {
    throw new MdxAuthoringError(
      `Spread attributes are not allowed on <${component}>. Pass explicit static props.`,
    );
  }

  if (
    attribute.type !== "mdxJsxAttribute" ||
    typeof attribute.name !== "string"
  ) {
    throw new MdxAuthoringError(
      `Unsupported JSX attribute on <${component}>.`,
    );
  }

  if (!ALLOWED_PROPS[component].has(attribute.name)) {
    throw new MdxAuthoringError(
      `Unsupported prop "${attribute.name}" on <${component}>.`,
    );
  }

  if (attribute.value === undefined || attribute.value === null) {
    if (!BOOLEAN_SHORTHAND_PROPS.has(attribute.name)) {
      throw new MdxAuthoringError(
        `Prop "${attribute.name}" on <${component}> needs a value.`,
      );
    }
    return;
  }

  if (typeof attribute.value === "string") {
    return;
  }

  const expression = attribute.value as unknown as {
    type?: string;
    data?: { estree?: { body?: unknown[] } };
  };

  if (expression.type !== "mdxJsxAttributeValueExpression") {
    throw new MdxAuthoringError(
      `Unsupported value for prop "${attribute.name}" on <${component}>.`,
    );
  }

  const body = expression.data?.estree?.body;
  const statement = body?.length === 1 ? (body[0] as EstreeNode | undefined) : undefined;
  if (
    !statement ||
    statement.type !== "ExpressionStatement" ||
    !isStaticLiteral(statement.expression)
  ) {
    throw staticLiteralError(component, attribute.name);
  }
}

function visit(node: AnyNode): void {
  switch (node.type) {
    case "mdxjsEsm":
      throw new MdxAuthoringError("MDX cannot include imports or exports.");
    case "mdxFlowExpression":
    case "mdxTextExpression":
      if (!isCommentExpression(node.value)) {
        throw new MdxAuthoringError(
          "Do not use {...} expressions in the text. Put data in a supported component prop.",
        );
      }
      break;
    case "mdxJsxFlowElement":
    case "mdxJsxTextElement": {
      if (!node.name || !ALLOWED_COMPONENTS.has(node.name)) {
        throw new MdxAuthoringError(
          "Only DataTable, BarChart and LineChart are allowed as custom components. Raw HTML is not allowed.",
        );
      }
      const component = node.name as MdxComponentName;
      for (const attribute of node.attributes ?? []) {
        validateAttribute(component, attribute);
      }
      break;
    }
    case "heading":
      if (node.depth === 1) {
        throw new MdxAuthoringError(
          "Do not start a post with a level-1 heading. The page title is already an h1; use ## or ###.",
        );
      }
      break;
    case "html":
      throw new MdxAuthoringError("Raw HTML is not allowed. Use Markdown instead.");
  }

  for (const child of node.children ?? []) {
    visit(child);
  }
}

/**
 * Authoring guard for the fixed MDX component set (DESIGN 16.3). It runs before
 * remark-gfm, so Markdown tables and footnotes are not mistaken for raw HTML.
 *
 * MDX is compiled and evaluated on the server, so this guard is a security
 * boundary: imports/exports, raw HTML, unknown JSX elements, spread attributes,
 * unknown props and every non-literal JSX expression are rejected before the
 * compiler can turn them into executable code.
 */
export function guardMdx() {
  return (tree: Root) => {
    visit(tree as unknown as AnyNode);
  };
}
