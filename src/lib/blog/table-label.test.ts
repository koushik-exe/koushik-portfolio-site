import * as React from "react";
import { describe, expect, it } from "vitest";

import {
  deriveTableLabel,
  markTablePart,
  textFromChildren,
} from "./table-label";

const h = React.createElement;

function MdxCaption(props: { children?: React.ReactNode }) {
  return h("caption", null, props.children);
}
function MdxThead(props: { children?: React.ReactNode }) {
  return h("thead", null, props.children);
}
function MdxTr(props: { children?: React.ReactNode }) {
  return h("tr", null, props.children);
}
function MdxTh(props: { children?: React.ReactNode }) {
  return h("th", null, props.children);
}

const Caption = markTablePart(MdxCaption, "caption");
const Thead = markTablePart(MdxThead, "thead");
const Tr = markTablePart(MdxTr, "tr");
const Th = markTablePart(MdxTh, "th");

describe("deriveTableLabel", () => {
  it("uses the caption when one is present", () => {
    const tree = h(
      "table",
      null,
      h("caption", null, "  Monthly orders  "),
      h(
        "thead",
        null,
        h("tr", null, h("th", null, "Month"), h("th", null, "Orders")),
      ),
    );

    expect(deriveTableLabel(tree)).toBe("Monthly orders");
  });

  it("joins header cells when there is no caption", () => {
    const tree = h(
      "table",
      null,
      h(
        "thead",
        null,
        h(
          "tr",
          null,
          h("th", null, "Month"),
          h("th", null, " Orders "),
          h("th", null, "Revenue"),
        ),
      ),
      h(
        "tbody",
        null,
        h(
          "tr",
          null,
          h("td", null, "Jan"),
          h("td", null, "12"),
          h("td", null, "1,200"),
        ),
      ),
    );

    expect(deriveTableLabel(tree)).toBe("Month, Orders, Revenue");
  });

  it("recognises tagged MDX component overrides", () => {
    const withCaption = h(
      "table",
      null,
      h(Caption, null, "Sample rows"),
      h(Thead, null, h(Tr, null, h(Th, null, "Tool"), h(Th, null, "Role"))),
    );
    expect(deriveTableLabel(withCaption)).toBe("Sample rows");

    const withoutCaption = h(
      "table",
      null,
      h(Thead, null, h(Tr, null, h(Th, null, "Tool"), h(Th, null, "Role"))),
    );
    expect(deriveTableLabel(withoutCaption)).toBe("Tool, Role");
  });

  it("uses header cells from a table without a thead", () => {
    const tree = h(
      "table",
      null,
      h(
        "tr",
        null,
        h("th", null, "Stage"),
        h("th", null, "Tool"),
      ),
      h("tr", null, h("td", null, "01"), h("td", null, "n8n")),
    );

    expect(deriveTableLabel(tree)).toBe("Stage, Tool");
  });

  it("falls back when there is no caption or header text", () => {
    expect(
      deriveTableLabel(
        h("table", null, h("tbody", null, h("tr", null, h("td", null, "x")))),
      ),
    ).toBe("Data table");
    expect(deriveTableLabel(null)).toBe("Data table");
    expect(
      deriveTableLabel(
        h(
          "table",
          null,
          h("thead", null, h("tr", null, h("th", null, "   "))),
        ),
      ),
    ).toBe("Data table");
    expect(deriveTableLabel("", "Custom fallback")).toBe("Custom fallback");
  });

  it("never uses body cell text for the name", () => {
    const tree = h(
      "table",
      null,
      h(
        "tbody",
        null,
        h("tr", null, h("td", null, "Private value"), h("td", null, "42")),
      ),
    );

    expect(deriveTableLabel(tree)).toBe("Data table");
  });
});

describe("textFromChildren", () => {
  it("flattens strings, numbers and nested elements", () => {
    expect(
      textFromChildren(["Total: ", h("strong", { key: "n" }, 12), " rows"]),
    ).toBe("Total: 12 rows");
    expect(textFromChildren(null)).toBe("");
  });
});
