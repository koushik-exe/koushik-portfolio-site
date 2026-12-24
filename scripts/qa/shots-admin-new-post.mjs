import { chromium } from "@playwright/test";
import { encode } from "next-auth/jwt";

import {
  adminSessionCookieSettings,
  assertLocalDatabaseTarget,
  loadRepoEnv,
  resolveBaseUrl,
  resolveOutDir,
} from "./lib/qa-paths.mjs";

loadRepoEnv();

const baseUrl = resolveBaseUrl();
const cookieSettings = adminSessionCookieSettings(baseUrl);
assertLocalDatabaseTarget();

const secret = process.env.AUTH_SECRET;
if (!secret) throw new Error("AUTH_SECRET missing");

const token = await encode({
  token: {
    sub: "1",
    name: "Koushik C",
    githubId: process.env.ADMIN_GITHUB_ID,
  },
  secret,
  salt: cookieSettings.salt,
  maxAge: 60 * 60,
});

const dir = resolveOutDir("admin-new-post");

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
  await context.addCookies([
    {
      name: cookieSettings.name,
      value: token,
      url: cookieSettings.url,
      httpOnly: cookieSettings.httpOnly,
      sameSite: cookieSettings.sameSite,
      secure: cookieSettings.secure,
    },
  ]);
  await context.addInitScript((value) => {
    localStorage.setItem("theme", value);
  }, theme);
  const page = await context.newPage();
  await page.goto(`${baseUrl}/admin/posts/new`, {
    waitUntil: "networkidle",
  });
  await page.addStyleTag({
    content:
      "nextjs-portal{display:none!important} header{position:static!important} nav[aria-label='Admin']{position:static!important}",
  });
  await page.waitForTimeout(400);
  return { context, page };
}

for (const theme of ["light", "dark"]) {
  for (const vp of widths) {
    const { context, page } = await open(theme, vp);
    await page.screenshot({
      path: `${dir}/build-studio-${vp.label}-${theme}.png`,
      fullPage: true,
    });
    await context.close();
  }
}

// Filled state with the split preview open at 1280 light.
{
  const vp = widths[2];
  const { context, page } = await open("light", vp);
  await page.getByLabel("Title").fill("Optimizing SQL Window Functions");
  await page
    .getByLabel("Description")
    .fill("A window-function walkthrough on a small retail dataset.");
  await page.getByLabel("Tags").fill("SQL");
  await page.getByLabel("Tags").press("Enter");
  await page.getByLabel("Tags").fill("Excel");
  await page.getByLabel("Tags").press("Enter");
  await page.getByRole("switch").click();
  await page.getByRole("button", { name: "+ BarChart" }).click();
  await page.waitForTimeout(500);
  await page.screenshot({
    path: `${dir}/build-studio-filled-split-1280-light.png`,
    fullPage: true,
  });
  await context.close();
}

// Each insert pill renders its real component in the split preview.
for (const [pill, file] of [
  ["+ DataTable", "build-studio-datatable-1280-light.png"],
  ["+ BarChart", "build-studio-barchart-1280-light.png"],
  ["+ LineChart", "build-studio-linechart-1280-light.png"],
]) {
  const vp = widths[2];
  const { context, page } = await open("light", vp);
  // Show the whole preview pane so the screenshot is not clipped at 30rem.
  await page.addStyleTag({
    content:
      "[aria-label='MDX preview']{max-height:none!important;overflow:visible!important}",
  });
  await page.getByRole("button", { name: pill }).click();
  await page.waitForTimeout(500);
  await page.screenshot({
    path: `${dir}/${file}`,
    fullPage: true,
  });
  await context.close();
}

// All three together in dark mode.
{
  const vp = widths[2];
  const { context, page } = await open("dark", vp);
  await page.addStyleTag({
    content:
      "[aria-label='MDX preview']{max-height:none!important;overflow:visible!important}",
  });
  for (const pill of ["+ DataTable", "+ BarChart", "+ LineChart"]) {
    await page.getByRole("button", { name: pill }).click();
  }
  await page.waitForTimeout(500);
  await page.screenshot({
    path: `${dir}/build-studio-components-1280-dark.png`,
    fullPage: true,
  });
  await context.close();
}

await browser.close();
console.log("admin new post screenshots written");
