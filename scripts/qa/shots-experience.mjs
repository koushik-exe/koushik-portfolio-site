import { chromium } from "@playwright/test";

import { resolveBaseUrl, resolveOutDir } from "./lib/qa-paths.mjs";

const baseUrl = resolveBaseUrl();
const dir = resolveOutDir("experience");

const widths = [
  { label: "375", width: 375, height: 900 },
  { label: "768", width: 768, height: 900 },
  { label: "1280", width: 1280, height: 900 },
];

const browser = await chromium.launch();

async function open(theme, vp, reducedMotion = "no-preference") {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    reducedMotion,
  });
  await context.addInitScript((value) => {
    localStorage.setItem("theme", value);
  }, theme);
  const page = await context.newPage();
  await page.goto(`${baseUrl}/experience`, {
    waitUntil: "networkidle",
  });
  await page.addStyleTag({
    content:
      "nextjs-portal{display:none!important} [data-site-background]{display:none!important}",
  });
  await page.waitForTimeout(400);
  return { context, page };
}

for (const theme of ["light", "dark"]) {
  for (const vp of widths) {
    const { context, page } = await open(theme, vp);
    await page.screenshot({
      path: `${dir}/build-${vp.label}-${theme}.png`,
      fullPage: true,
    });

    await context.close();
  }
}

// Interaction states at 1280 light.
{
  const vp = widths[2];
  const { context, page } = await open("light", vp);

  await page.getByRole("button", { name: "Customer ops (Altruist / Airtel)" }).click();
  await page.waitForTimeout(300);
  await page.screenshot({
    path: `${dir}/filter-altruist-1280-light.png`,
    fullPage: true,
  });

  await page.getByRole("button", { name: "All experience" }).click();
  await page.getByRole("tab", { name: "Prepaid" }).click();
  await page.getByText("Project scope & standards").click();
  await page.waitForTimeout(300);
  await page.screenshot({
    path: `${dir}/tabs-and-disclosure-1280-light.png`,
    fullPage: true,
  });

  // Keyboard walk: tab into the filter group, then arrow through role tabs.
  await page.getByRole("tab", { name: "Postpaid" }).focus();
  await page.keyboard.press("ArrowRight");
  const selected = await page
    .getByRole("tab", { name: "Prepaid" })
    .getAttribute("aria-selected");
  console.log("arrow-key selected Prepaid tab:", selected);

  await context.close();
}

// Reduced motion: the availability signal must be static.
{
  const vp = widths[2];
  const { context, page } = await open("light", vp, "reduce");
  const animation = await page
    .locator('[class*="animate-signal"]')
    .first()
    .evaluate((node) => getComputedStyle(node).animationDuration);
  console.log("reduced-motion signal duration:", animation);
  await page.screenshot({
    path: `${dir}/reduced-motion-1280-light.png`,
    fullPage: true,
  });
  await context.close();
}

await browser.close();
console.log("experience screenshots written");
