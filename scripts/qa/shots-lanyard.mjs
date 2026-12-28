// Screenshot capture for the home page 3D lanyard stage and its hardware close-up
// (hanger, cap, guards, slot liner and shackle at the top of the card).
//
// Optional env:
//   QA_OUT_DIR               absolute base dir (suite "lanyard" appended)
//   QA_BASE_URL              server origin (default http://localhost:3000)
import { chromium } from "@playwright/test";

import { resolveBaseUrl, resolveOutDir } from "./lib/qa-paths.mjs";

const baseUrl = resolveBaseUrl();
const dir = resolveOutDir("lanyard");
const targetUrl = `${baseUrl}/`;

const widths = [
  { label: "375", width: 375, height: 900 },
  { label: "768", width: 768, height: 900 },
  { label: "1280", width: 1280, height: 900 },
];
const themes = ["light", "dark"];

const CANVAS_SELECTOR = '[data-lanyard-stage="true"] canvas[data-lanyard-canvas="true"]';
const STAGE_SELECTOR = '[data-lanyard-stage="true"]';
const SETTLE_MS = 2200;
const HANGER_CLIP = { offsetX: -110, offsetY: 30, width: 220, height: 180 };

const failures = [];
const written = [];
let browser;

function writeShot(name) {
  const path = `${dir}/${name}`;
  written.push(path);
  return path;
}

async function capture(theme, vp, { reducedMotion = "no-preference" } = {}) {
  const label = `${theme}-${vp.label}`;
  let context;
  try {
    context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 3,
      reducedMotion,
    });
    await context.addInitScript((value) => {
      localStorage.setItem("theme", value);
    }, theme);
    const page = await context.newPage();

    const consoleErrors = [];
    const badResponses = [];
    page.on("response", (res) => {
      if (res.status() >= 400) badResponses.push(`${res.status()} ${res.url()}`);
    });
    page.on("console", (msg) => {
      if (msg.type() !== "error") return;
      const text = msg.text();
      // @vercel/analytics injects /_vercel/insights/script.js in production
      // builds; a local `next start` has no Vercel edge for it and returns
      // a 404 text/plain. Ignore that local-server noise only.
      if (text.includes("/_vercel/insights/script.js")) return;
      if (
        text.startsWith("Failed to load resource") &&
        text.includes("404") &&
        badResponses.length > 0 &&
        badResponses.every((entry) => entry.includes("/_vercel/insights/script.js"))
      ) {
        return;
      }
      consoleErrors.push(`console.error: ${text}`);
    });
    page.on("pageerror", (err) => {
      consoleErrors.push(`pageerror: ${err.message}`);
    });

    await page.goto(targetUrl, { waitUntil: "networkidle", timeout: 45000 });
    await page.addStyleTag({
      content: "nextjs-portal{display:none!important}",
    });

    try {
      await page.waitForSelector(CANVAS_SELECTOR, {
        state: "attached",
        timeout: 15000,
      });
    } catch {
      failures.push(
        `[${label}] canvas ${CANVAS_SELECTOR} did not appear within 15s at ${targetUrl}`,
      );
    }

    await page.waitForTimeout(SETTLE_MS);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    if (overflow > 1) {
      failures.push(
        `[${label}] horizontal overflow: scrollWidth exceeds innerWidth by ${overflow}px`,
      );
    }

    const stage = page.locator(STAGE_SELECTOR).first();
    const stageCount = await stage.count();
    if (stageCount === 0) {
      failures.push(`[${label}] stage element ${STAGE_SELECTOR} not found`);
    } else {
      // Put the stage near the top of the viewport so the hanger clip sits
      // inside the visible viewport at every width (clip is viewport-relative).
      await stage.evaluate((node) => {
        const rect = node.getBoundingClientRect();
        window.scrollTo(0, Math.max(0, rect.top + window.scrollY - 60));
      });
      await page.waitForTimeout(400);

      await stage.screenshot({
        path: writeShot(`stage-${label}.png`),
        animations: "allow",
      });

      const stageBox = await stage.boundingBox();
      if (!stageBox) throw new Error("stage has no bounding box");

      const clip = {
        x: Math.round(stageBox.x + stageBox.width / 2 + HANGER_CLIP.offsetX),
        y: Math.round(stageBox.y + HANGER_CLIP.offsetY),
        width: HANGER_CLIP.width,
        height: HANGER_CLIP.height,
      };
      const cropName =
        reducedMotion === "reduce"
          ? `hanger-reduced-${vp.label}.png`
          : `hanger-${label}.png`;
      await page.screenshot({
        path: writeShot(cropName),
        clip,
        animations: "allow",
      });
    }

    if (consoleErrors.length > 0) {
      failures.push(
        `[${label}] console/page errors:\n  ${consoleErrors.join("\n  ")}`,
      );
    }

    console.log(`captured ${label} (${reducedMotion})`);
  } catch (error) {
    failures.push(`[${label}] capture threw: ${error?.message ?? error}`);
  } finally {
    if (context) await context.close().catch(() => {});
  }
}

try {
  console.log(`lanyard QA: url=${targetUrl}`);
  browser = await chromium.launch({
    args: [
      "--use-angle=swiftshader",
      "--enable-unsafe-swiftshader",
      "--ignore-gpu-blocklist",
    ],
  });

  for (const theme of themes) {
    for (const vp of widths) {
      await capture(theme, vp);
    }
  }

  // Reduced motion close-up at 1280 light.
  await capture("light", widths[2], { reducedMotion: "reduce" });
} finally {
  if (browser) await browser.close().catch(() => {});
}

console.log(`\nOutput directory: ${dir}`);
for (const path of written) console.log(path);

if (failures.length > 0) {
  console.error(`\n${failures.length} QA failure(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log("\nlanyard screenshots written; all assertions passed");
}
