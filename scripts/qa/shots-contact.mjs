import { chromium } from "@playwright/test";

import { resolveBaseUrl, resolveOutDir } from "./lib/qa-paths.mjs";

const baseUrl = resolveBaseUrl();
const dir = resolveOutDir("contact");

const widths = [
  { label: "375", width: 375, height: 900 },
  { label: "768", width: 768, height: 900 },
  { label: "1280", width: 1280, height: 900 },
];

const browser = await chromium.launch();

for (const theme of ["light", "dark"]) {
  for (const vp of widths) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    });
    await context.addInitScript((value) => {
      localStorage.setItem("theme", value);
    }, theme);
    const page = await context.newPage();
    await page.goto(`${baseUrl}/contact`, {
      waitUntil: "networkidle",
    });
    await page.addStyleTag({
      content:
        "nextjs-portal{display:none!important} [data-site-background]{display:none!important}",
    });
    await page.waitForTimeout(400);
    await page.screenshot({
      path: `${dir}/build-${vp.label}-${theme}.png`,
      fullPage: true,
    });

    if (vp.label === "1280") {
      await page.getByRole("button", { name: "Request intro" }).click();
      await page.waitForTimeout(300);
      await page.screenshot({
        path: `${dir}/intro-${vp.label}-${theme}.png`,
        fullPage: true,
      });

      await page.getByRole("button", { name: "Message" }).click();
      await page.getByRole("button", { name: "Send message" }).click();
      await page.waitForTimeout(300);
      await page.screenshot({
        path: `${dir}/error-${vp.label}-${theme}.png`,
        fullPage: true,
      });
    }
    await context.close();
  }
}

await browser.close();
console.log("contact screenshots written");
