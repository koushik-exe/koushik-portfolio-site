import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { renderMdx } from "./render-mdx";

describe("renderMdx table region label", () => {
  it("names the scroll region from the Markdown header cells", async () => {
    const element = await renderMdx(
      [
        "| Tool | Role |",
        "| --- | --- |",
        "| n8n | Orchestration |",
      ].join("\n"),
    );
    const html = renderToStaticMarkup(element);

    expect(html).toContain('role="region"');
    expect(html).toContain('aria-label="Tool, Role"');
    expect(html).not.toContain('aria-label="Data table"');
    expect(html).toContain("<th");
  });
});
