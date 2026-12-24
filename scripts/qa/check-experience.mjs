import { chromium } from "@playwright/test";

import { resolveBaseUrl } from "./lib/qa-paths.mjs";

const baseUrl = resolveBaseUrl();
const browser = await chromium.launch();

for (const theme of ["light", "dark"]) {
  for (const width of [375, 768, 1280]) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
    });
    await context.addInitScript((value) => {
      localStorage.setItem("theme", value);
    }, theme);
    const page = await context.newPage();
    await page.goto(`${baseUrl}/experience`, {
      waitUntil: "networkidle",
    });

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

    const filters = await page.getByRole("group").getByRole("button").evaluateAll(
      (nodes) => nodes.map((n) => n.getBoundingClientRect().height),
    );

    const contactHref = await page
      .getByRole("link", { name: "Contact" })
      .first()
      .getAttribute("href");

    console.log(
      JSON.stringify({
        theme,
        width,
        overflow,
        emailLeak,
        minFilterHeight: Math.min(...filters),
        contactHref,
        headings,
      }),
    );

    if (width === 1280 && theme === "light") {
      await page
        .getByRole("button", { name: "AI & data (ObjectWays)" })
        .click();
      console.log(
        "objectways filter — Business Associate visible:",
        await page
          .getByRole("heading", { name: "Business Associate" })
          .isVisible(),
      );
      await page.getByRole("button", { name: "All experience" }).focus();
      const outline = await page
        .getByRole("button", { name: "All experience" })
        .evaluate((n) => getComputedStyle(n).outlineWidth);
      console.log("focus outline width:", outline);
    }

    await context.close();
  }
}

await browser.close();
