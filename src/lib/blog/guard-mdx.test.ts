import { compile, evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import { describe, expect, it } from "vitest";

import { guardMdx, MDX_COMPONENTS, MdxAuthoringError } from "./guard-mdx";

const plugins = { remarkPlugins: [guardMdx, remarkGfm] };

async function compileWithGuard(source: string): Promise<void> {
  await compile(source, plugins);
}

describe("guardMdx", () => {
  it("allows Markdown and the three custom components with static props", async () => {
    await expect(
      compileWithGuard(
        [
          "## A heading",
          "",
          "Some **text** with a [link](/projects).",
          "",
          '<DataTable caption="Orders" note="Synthetic data" compact columns={[{ key: "month", label: "Month" }, { key: "orders", label: "Orders", align: "right" }]} rows={[{ month: "Jan", orders: 12 }]} source="Sample" />',
          "",
          '<BarChart title="Orders peak" summary="Monthly orders" unit="orders" animate={false} data={[{ label: "Jan", value: 12 }, { label: "Feb", value: -2.5 }]} />',
          "",
          '<LineChart title="Trend" summary="Orders by month" labels={["Jan", "Feb"]} series={[{ name: "Orders", values: [1, 2] }]} />',
          "",
          "| Month | Orders |",
          "|---|---|",
          "| Jan | 12 |",
        ].join("\n"),
      ),
    ).resolves.toBeUndefined();
  });

  it("rejects imports and exports", async () => {
    await expect(compileWithGuard("import x from 'x'")).rejects.toThrow(
      "imports or exports",
    );
    await expect(compileWithGuard("export const meta = {}")).rejects.toThrow(
      "imports or exports",
    );
  });

  it("rejects raw HTML", async () => {
    await expect(compileWithGuard("<div>Hello</div>")).rejects.toThrow(
      "Raw HTML is not allowed",
    );
    await expect(
      compileWithGuard('<img src="x" onError="alert(1)" />'),
    ).rejects.toThrow("Raw HTML is not allowed");
  });

  it("rejects unknown custom components and fragments", async () => {
    await expect(compileWithGuard("<Chart data={[1]} />")).rejects.toThrow(
      "Only DataTable, BarChart and LineChart",
    );
    await expect(compileWithGuard("<DataTable.Inner />")).rejects.toThrow(
      "Only DataTable, BarChart and LineChart",
    );
    await expect(compileWithGuard("<>fragment</>")).rejects.toThrow(
      "Only DataTable, BarChart and LineChart",
    );
  });

  it("rejects a level-1 heading", async () => {
    await expect(compileWithGuard("# Title")).rejects.toThrow("level-1 heading");
  });

  it("rejects a child expression but allows a comment expression", async () => {
    await expect(compileWithGuard("{process.env.SECRET}")).rejects.toThrow(
      "Do not use {...} expressions",
    );
    await expect(compileWithGuard("{/* a note */}")).resolves.toBeUndefined();
  });

  it("rejects comment expressions that try to escape the comment", async () => {
    await expect(
      compileWithGuard("{/* a note */ process.env.SECRET /* */}"),
    ).rejects.toThrow("Do not use {...} expressions");
    await expect(
      compileWithGuard("{/* a note */ 1 + 2 /* */}"),
    ).rejects.toThrow("Do not use {...} expressions");
    await expect(
      compileWithGuard("{/* outer /* inner */}"),
    ).rejects.toThrow("Do not use {...} expressions");
  });

  it("rejects non-literal JSX attribute expressions", async () => {
    for (const prop of [
      "process.env.SECRET",
      "secret",
      "getRows()",
      "(() => [{ month: 'Jan' }])()",
      "`${process.env.SECRET}`",
      "process.env.NODE_ENV === 'production' ? [] : []",
      "({ ...rows })",
      "(() => [])",
      "rows.map(render)",
      "[...rows]",
    ]) {
      await expect(
        compileWithGuard(
          `<DataTable caption="Orders" rows={${prop}} />`,
        ),
      ).rejects.toThrow("must be a static literal value");
    }
  });

  it("rejects spread attributes", async () => {
    await expect(
      compileWithGuard('<DataTable caption="Orders" {...props} />'),
    ).rejects.toThrow("Spread attributes are not allowed");
    await expect(
      compileWithGuard(
        '<DataTable caption="Orders" {...{ rows: [], columns: [] }} />',
      ),
    ).rejects.toThrow("Spread attributes are not allowed");
  });

  it("rejects unknown props including event handlers and raw HTML props", async () => {
    await expect(
      compileWithGuard('<DataTable caption="Orders" onClick={() => 1} />'),
    ).rejects.toThrow('Unsupported prop "onClick"');
    await expect(
      compileWithGuard(
        '<DataTable caption="Orders" dangerouslySetInnerHTML={{ __html: "<b>x</b>" }} />',
      ),
    ).rejects.toThrow('Unsupported prop "dangerouslySetInnerHTML"');
    await expect(
      compileWithGuard('<DataTable caption="Orders" className="x" />'),
    ).rejects.toThrow('Unsupported prop "className"');
  });

  it("rejects dangerous object keys and non-standard property forms", async () => {
    await expect(
      compileWithGuard(
        '<DataTable caption="Orders" rows={[{ "__proto__": { polluted: true } }]} />',
      ),
    ).rejects.toThrow("must be a static literal value");
    await expect(
      compileWithGuard(
        '<DataTable caption="Orders" rows={[{ constructor: "x" }]} />',
      ),
    ).rejects.toThrow("must be a static literal value");
    await expect(
      compileWithGuard(
        '<DataTable caption="Orders" rows={[{ get x() { return 1; } }]} />',
      ),
    ).rejects.toThrow("must be a static literal value");
  });

  it("rejects missing values for non-boolean props and allows boolean shorthand only where valid", async () => {
    await expect(
      compileWithGuard('<DataTable caption="Orders" compact />'),
    ).resolves.toBeUndefined();
    await expect(
      compileWithGuard(
        '<BarChart title="Orders" summary="Monthly orders" data={[]} animate />',
      ),
    ).resolves.toBeUndefined();
    await expect(
      compileWithGuard("<DataTable rows />"),
    ).rejects.toThrow('Prop "rows" on <DataTable> needs a value.');
  });

  it("rejects executable code before server-side MDX evaluation", async () => {
    const scope = globalThis as { __mdxGuardProbe?: boolean };
    delete scope.__mdxGuardProbe;

    await expect(
      evaluate(
        '<DataTable caption="x" rows={((globalThis).__mdxGuardProbe = true, [])} />',
        { ...runtime, ...plugins },
      ),
    ).rejects.toBeInstanceOf(MdxAuthoringError);
    expect(scope.__mdxGuardProbe).toBeUndefined();
  });

  it("exposes the allowed component names", () => {
    expect(MDX_COMPONENTS).toEqual(["DataTable", "BarChart", "LineChart"]);
  });
});
