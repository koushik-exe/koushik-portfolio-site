import assert from "node:assert/strict";

import { chromium } from "@playwright/test";

import { resolveBaseUrl } from "./lib/qa-paths.mjs";

const baseUrl = resolveBaseUrl();
let browser;

async function withPage(theme, width, run) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
  });
  try {
    await context.addInitScript((value) => {
      localStorage.setItem("theme", value);
    }, theme);
    const page = await context.newPage();
    await page.goto(`${baseUrl}/experience`, {
      waitUntil: "networkidle",
    });
    return await run(page);
  } finally {
    await context.close();
  }
}

try {
  browser = await chromium.launch();

  for (const theme of ["light", "dark"]) {
    for (const width of [375, 768, 1280]) {
      const result = await withPage(theme, width, async (page) => {
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );

        const headings = await page
          .locator("h1, h2, h3")
          .evaluateAll((nodes) =>
            nodes.map((n) => `${n.tagName}:${n.textContent?.trim()}`),
          );

        const emailLeak = await page
          .locator("body")
          .innerText()
          .then((text) => /@|example\.com|koushik\.c\.analytics/i.test(text));

        const filters = await page
          .getByRole("group")
          .getByRole("button")
          .evaluateAll((nodes) =>
            nodes.map((n) => n.getBoundingClientRect().height),
          );

        const contactHref = await page
          .getByRole("link", { name: "Contact" })
          .first()
          .getAttribute("href");

        const base = {
          theme,
          width,
          overflow,
          emailLeak,
          minFilterHeight: Math.min(...filters),
          contactHref,
          headings,
        };

        if (width === 1280 && theme === "light") {
          await page
            .getByRole("button", { name: "AI & data (ObjectWays)" })
            .click();
          const businessAssociateVisible = await page
            .getByRole("heading", { name: "Business Associate" })
            .isVisible();
          const juniorAnalystVisible = await page
            .getByRole("heading", { name: "Junior Analyst" })
            .isVisible();
          console.log(
            "objectways filter — Business Associate visible:",
            businessAssociateVisible,
          );
          await page.getByRole("button", { name: "All experience" }).focus();
          const outline = await page
            .getByRole("button", { name: "All experience" })
            .evaluate((n) => getComputedStyle(n).outlineWidth);
          console.log("focus outline width:", outline);
          return {
            ...base,
            interaction: {
              businessAssociateVisible,
              juniorAnalystVisible,
              outline,
            },
          };
        }

        return base;
      });

      assert.ok(
        result.overflow <= 0,
        `/experience overflows horizontally at ${width}px (${theme}): ${result.overflow}px`,
      );
      assert.equal(
        result.emailLeak,
        false,
        `/experience exposes an email-like string at ${width}px (${theme}).`,
      );
      assert.ok(
        result.minFilterHeight >= 44,
        `/experience filter button is ${result.minFilterHeight}px tall at ${width}px (${theme}); expected at least 44px.`,
      );
      assert.equal(
        result.contactHref,
        "/contact",
        `/experience Contact link points to ${result.contactHref} at ${width}px (${theme}).`,
      );
      assert.deepEqual(
        result.headings,
        [
          "H1:Work Experience",
          "H2:Roles",
          "H3:Junior Analyst",
          "H3:Business Associate",
        ],
        `/experience headings changed at ${width}px (${theme}).`,
      );

      if (result.interaction) {
        assert.equal(
          result.interaction.businessAssociateVisible,
          false,
          "ObjectWays filter should hide the Business Associate role.",
        );
        assert.equal(
          result.interaction.juniorAnalystVisible,
          true,
          "ObjectWays filter should keep the Junior Analyst role visible.",
        );
        const outlineWidth = Number.parseFloat(result.interaction.outline);
        assert.ok(
          Number.isFinite(outlineWidth) && outlineWidth >= 2,
          `Experience filter focus outline is ${result.interaction.outline}; expected at least 2px.`,
        );
      }

      console.log(JSON.stringify(result));
    }
  }

  console.log("experience checks passed");
} finally {
  if (browser) await browser.close();
}
