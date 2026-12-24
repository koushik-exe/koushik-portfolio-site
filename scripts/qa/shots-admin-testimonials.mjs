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

const dir = resolveOutDir("admin-testimonials");

const widths = [
  { label: "375", width: 375, height: 900 },
  { label: "768", width: 768, height: 900 },
  { label: "1280", width: 1280, height: 900 },
];

let browser;

/**
 * Refuse to capture anything unless the page rendered the zero-row empty
 * state. A populated database could otherwise expose real testimonials.
 */
async function assertZeroRowPrecondition(page) {
  const state = await page.evaluate(() => ({
    cards: document.querySelectorAll("article").length,
    emptyState: Boolean(
      document.querySelector('section[aria-label="Empty state"]'),
    ),
    previewSampleButtons: [
      ...document.querySelectorAll("button"),
    ].filter((button) => button.textContent?.trim() === "Preview Sample")
      .length,
  }));
  if (
    state.cards !== 0 ||
    !state.emptyState ||
    state.previewSampleButtons === 0
  ) {
    throw new Error(
      "Admin testimonials QA requires a signed-in local admin page backed by an isolated zero-row database; refusing to capture screenshots.",
    );
  }
}

async function open(theme, vp, reducedMotion = "no-preference") {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    reducedMotion,
  });
  try {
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
    await assertZeroRowPrecondition(page);
    return { context, page, errors };
  } catch (error) {
    await context.close();
    throw error;
  }
}

async function withPage(theme, vp, reducedMotion, run) {
  const { context, page, errors } = await open(theme, vp, reducedMotion);
  try {
    return await run({ page, errors });
  } finally {
    await context.close();
  }
}

try {
  browser = await chromium.launch();

  const overflowChecks = [];
  for (const theme of ["light", "dark"]) {
    for (const vp of widths) {
      const check = await withPage(
        theme,
        vp,
        "no-preference",
        async ({ page, errors }) => {
          await page.screenshot({
            path: `${dir}/build-testimonials-${vp.label}-${theme}.png`,
            fullPage: true,
          });
          const overflow = await page.evaluate(() => ({
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            h1: document.querySelector("h1")?.textContent ?? null,
          }));
          return { theme, width: vp.label, ...overflow, errors };
        },
      );
      overflowChecks.push(check);
    }
  }

  // Preview sample toggle + search / filter / sort feedback at 1280 light.
  const light = await withPage(
    "light",
    widths[2],
    "no-preference",
    async ({ page, errors }) => {
      await page
        .getByRole("button", { name: "Preview Sample", exact: true })
        .click();
      await page.waitForTimeout(200);
      await page.screenshot({
        path: `${dir}/build-testimonials-sample-1280-light.png`,
        fullPage: true,
      });

      // Toggle the sample publish state.
      await page
        .getByRole("button", { name: /Toggle sample publish state/ })
        .click();
      await page.waitForTimeout(150);
      await page.screenshot({
        path: `${dir}/build-testimonials-sample-draft-1280-light.png`,
        fullPage: true,
      });

      // Ctrl+K must focus the search field.
      await page.keyboard.press("Control+k");
      const focusedId = await page.evaluate(
        () => document.activeElement?.id ?? null,
      );
      if (focusedId !== "testimonial-search") {
        throw new Error(
          `Ctrl+K focus landed on ${focusedId ?? "no element"} instead of testimonial-search.`,
        );
      }
      await page.keyboard.type("priya");
      await page.getByRole("button", { name: /Pending Consent/ }).click();
      await page.getByLabel("Sort testimonials").selectOption("name");
      await page.waitForTimeout(200);
      await page.screenshot({
        path: `${dir}/build-testimonials-empty-filtered-1280-light.png`,
        fullPage: true,
      });

      return { focusedAfterCtrlK: focusedId, errors };
    },
  );

  // Dark mode empty state with sample preview.
  const dark = await withPage(
    "dark",
    widths[2],
    "no-preference",
    async ({ page, errors }) => {
      await page
        .getByRole("button", { name: "Preview Sample", exact: true })
        .click();
      await page.waitForTimeout(200);
      await page.screenshot({
        path: `${dir}/build-testimonials-sample-1280-dark.png`,
        fullPage: true,
      });
      return { errors };
    },
  );
  console.log(
    "interaction check:",
    JSON.stringify({
      focusedAfterCtrlK: light.focusedAfterCtrlK,
      lightErrors: light.errors,
      darkErrors: dark.errors,
    }),
  );

  // Mobile interaction check at 375 (sample preview + search) and reduced motion.
  const mobile = await withPage(
    "light",
    widths[0],
    "reduce",
    async ({ page, errors }) => {
      await page
        .getByRole("button", { name: "Preview Sample", exact: true })
        .click();
      await page.waitForTimeout(150);
      await page.screenshot({
        path: `${dir}/build-testimonials-sample-375-light-reduced.png`,
        fullPage: true,
      });
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      return { ...overflow, errors };
    },
  );
  console.log("mobile sample:", JSON.stringify(mobile));

  // Keyboard tab order sanity: tab reaches header, nav and main controls.
  const tabStops = await withPage(
    "light",
    widths[2],
    "no-preference",
    async ({ page }) => {
      const stops = [];
      for (let i = 0; i < 14; i += 1) {
        await page.keyboard.press("Tab");
        const info = await page.evaluate(() => {
          const el = document.activeElement;
          if (!(el instanceof HTMLElement)) return null;
          const style = getComputedStyle(el);
          return {
            tag: el.tagName,
            text: (
              el.innerText ||
              el.getAttribute("aria-label") ||
              el.id ||
              ""
            )
              .trim()
              .slice(0, 40),
            outlineWidth: style.outlineWidth,
            outlineStyle: style.outlineStyle,
          };
        });
        stops.push(info);
      }
      return stops;
    },
  );
  console.log("tab stops:", JSON.stringify(tabStops));
  console.log("overflow checks:", JSON.stringify(overflowChecks, null, 2));
} finally {
  if (browser) await browser.close();
}
