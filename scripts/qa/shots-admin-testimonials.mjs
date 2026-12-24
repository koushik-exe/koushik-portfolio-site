import { chromium } from "@playwright/test";
import { encode } from "next-auth/jwt";

import {
  adminSessionCookieSettings,
  loadRepoEnv,
  resolveBaseUrl,
  resolveOutDir,
} from "./lib/qa-paths.mjs";

loadRepoEnv();

const baseUrl = resolveBaseUrl();
const cookieSettings = adminSessionCookieSettings(baseUrl);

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

const dir = resolveOutDir("admin-testimonials");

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
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(`${baseUrl}/admin/testimonials`, {
    waitUntil: "networkidle",
  });
  await page.addStyleTag({
    content:
      "nextjs-portal{display:none!important} header{position:static!important} nav[aria-label='Admin']{position:static!important}",
  });
  await page.waitForTimeout(400);
  return { context, page, errors };
}

const overflowChecks = [];
for (const theme of ["light", "dark"]) {
  for (const vp of widths) {
    const { context, page, errors } = await open(theme, vp);
    await page.screenshot({
      path: `${dir}/build-testimonials-${vp.label}-${theme}.png`,
      fullPage: true,
    });
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      h1: document.querySelector("h1")?.textContent ?? null,
    }));
    overflowChecks.push({ theme, width: vp.label, ...overflow, errors });
    await context.close();
  }
}

// Preview sample toggle + search / filter / sort feedback at 1280 light.
{
  const { context, page, errors } = await open("light", widths[2]);
  await page.getByRole("button", { name: "Preview Sample" }).click();
  await page.waitForTimeout(200);
  await page.screenshot({
    path: `${dir}/build-testimonials-sample-1280-light.png`,
    fullPage: true,
  });

  // Toggle the sample publish state.
  const sampleToggle = page.getByRole("switch", {
    name: /Toggle sample publish state/,
  });
  if ((await sampleToggle.count()) === 0) {
    // fallback: label-based button
    await page
      .getByRole("button", { name: /Toggle sample publish state/ })
      .click();
  } else {
    await sampleToggle.click();
  }
  await page.waitForTimeout(150);
  await page.screenshot({
    path: `${dir}/build-testimonials-sample-draft-1280-light.png`,
    fullPage: true,
  });

  // Ctrl+K focuses the search field.
  await page.keyboard.press("Control+k");
  const focusedId = await page.evaluate(() => document.activeElement?.id);
  if (focusedId !== "testimonial-search") {
    errors.push(`Ctrl+K focus landed on ${focusedId}`);
  }
  await page.keyboard.type("priya");
  await page.getByRole("button", { name: /Pending Consent/ }).click();
  await page.getByLabel("Sort testimonials").selectOption("name");
  await page.waitForTimeout(200);
  await page.screenshot({
    path: `${dir}/build-testimonials-empty-filtered-1280-light.png`,
    fullPage: true,
  });

  // Dark mode empty state with sample preview.
  await context.close();
  const dark = await open("dark", widths[2]);
  await dark.page.getByRole("button", { name: "Preview Sample" }).click();
  await dark.page.waitForTimeout(200);
  await dark.page.screenshot({
    path: `${dir}/build-testimonials-sample-1280-dark.png`,
    fullPage: true,
  });
  console.log(
    "interaction check:",
    JSON.stringify({
      focusedAfterCtrlK: focusedId,
      lightErrors: errors,
      darkErrors: dark.errors,
    }),
  );
  await dark.context.close();
}

// Mobile interaction check at 375 (sample preview + search) and reduced motion.
{
  const { context, page, errors } = await open("light", widths[0], "reduce");
  await page.getByRole("button", { name: "Preview Sample" }).click();
  await page.waitForTimeout(150);
  await page.screenshot({
    path: `${dir}/build-testimonials-sample-375-light-reduced.png`,
    fullPage: true,
  });
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  console.log(
    "mobile sample:",
    JSON.stringify({ ...overflow, errors }),
  );
  await context.close();
}

// Keyboard tab order sanity: tab reaches header, nav and main controls.
{
  const { context, page } = await open("light", widths[2]);
  const tabStops = [];
  for (let i = 0; i < 14; i += 1) {
    await page.keyboard.press("Tab");
    const info = await page.evaluate(() => {
      const el = document.activeElement;
      if (!(el instanceof HTMLElement)) return null;
      const style = getComputedStyle(el);
      return {
        tag: el.tagName,
        text: (el.innerText || el.getAttribute("aria-label") || el.id || "")
          .trim()
          .slice(0, 40),
        outlineWidth: style.outlineWidth,
        outlineStyle: style.outlineStyle,
      };
    });
    tabStops.push(info);
  }
  console.log("tab stops:", JSON.stringify(tabStops));
  await context.close();
}

await browser.close();
console.log("overflow checks:", JSON.stringify(overflowChecks, null, 2));
