import { describe, expect, it } from "vitest";

import { previewComponent } from "@/lib/admin/component-preview";
import { COMPONENT_SNIPPETS } from "@/lib/admin/post-editor";

describe("previewComponent", () => {
  it("reads the DataTable snippet into real columns and rows", () => {
    const preview = previewComponent(COMPONENT_SNIPPETS.datatable);

    expect(preview?.name).toBe("DataTable");
    if (preview?.name !== "DataTable") return;
    expect(preview.props.caption).toBe("Table caption");
    expect(preview.props.note).toBe("Replace with your own figures.");
    expect(preview.props.columns).toEqual([
      { key: "metric", label: "Metric" },
      { key: "value", label: "Value", align: "right" },
    ]);
    expect(preview.props.rows).toEqual([
      { metric: "First row", value: 0 },
      { metric: "Second row", value: 0 },
    ]);
  });

  it("reads the BarChart snippet into labelled bars", () => {
    const preview = previewComponent(COMPONENT_SNIPPETS.barchart);

    expect(preview?.name).toBe("BarChart");
    if (preview?.name !== "BarChart") return;
    expect(preview.props.title).toBe("Chart title");
    expect(preview.props.data).toEqual([
      { label: "Label A", value: 1 },
      { label: "Label B", value: 2 },
    ]);
    expect(preview.props.source).toBe("Where the numbers come from");
  });

  it("reads the LineChart snippet into one series", () => {
    const preview = previewComponent(COMPONENT_SNIPPETS.linechart);

    expect(preview?.name).toBe("LineChart");
    if (preview?.name !== "LineChart") return;
    expect(preview.props.labels).toEqual(["Label A", "Label B", "Label C"]);
    expect(preview.props.series).toEqual([
      { name: "Series", values: [1, 2, 3] },
    ]);
  });

  it("accepts single quotes, decimals and negative values", () => {
    const preview = previewComponent(
      `<BarChart title='Change' summary='Quarter over quarter.' data={[{ label: 'Q1', value: -1.5 }, { label: 'Q2', value: 2.25 }]} />`,
    );

    expect(preview?.name).toBe("BarChart");
    if (preview?.name !== "BarChart") return;
    expect(preview.props.data).toEqual([
      { label: "Q1", value: -1.5 },
      { label: "Q2", value: 2.25 },
    ]);
  });

  it("returns null when a prop is a variable rather than a literal", () => {
    expect(
      previewComponent(
        '<DataTable caption="Rows" columns={columns} rows={rows} />',
      ),
    ).toBeNull();
  });

  it("returns null for spreads and function calls", () => {
    expect(
      previewComponent(
        '<BarChart title="Chart" summary="Text" data={[...rows]} />',
      ),
    ).toBeNull();
    expect(
      previewComponent(
        '<BarChart title="Chart" summary="Text" data={makeData()} />',
      ),
    ).toBeNull();
  });

  it("returns null when required props are missing", () => {
    expect(previewComponent('<DataTable caption="Rows" />')).toBeNull();
    expect(previewComponent('<BarChart title="Chart" />')).toBeNull();
  });

  it("rejects a line series whose values do not match the labels", () => {
    expect(
      previewComponent(
        '<LineChart title="Chart" summary="Text" labels={["A", "B"]} series={[{ name: "S", values: [1] }]} />',
      ),
    ).toBeNull();
  });

  it("ignores unknown component names", () => {
    expect(
      previewComponent('<Callout title="Note" body="Text" />'),
    ).toBeNull();
  });
});
