// Screenshot capture and assertions for the home page 3D lanyard stage:
// top ribbon clamp, D-carabiner hanger close-ups, theme/width passes, reduced
// motion and the no-WebGL static fallback.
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
const FALLBACK_SELECTOR = '[data-lanyard-fallback="true"]';
const UNDERLAY_SELECTOR = '[data-lanyard-underlay="true"]';
const CLAMP_SELECTOR = "[data-static-ribbon-clamp]";
const SETTLE_MS = 2200;
// Scroll the stage far enough below the viewport top that the sticky site
// header never covers the "Identity card" row, clamp or hanger captures.
const STAGE_SCROLL_TOP = 160;
// The wrapper (and header rule) is 20px above the stage at base and 24px above
// from `sm`, and the header labels sit another ~50px higher, so offsetY -78
// keeps the full `Identity card / 01 / 01` row, rule, clamp and hanger inside
// the clip at every width.
const TOP_CLIP = { offsetY: -78, width: 460, height: 400 };
const HANGER_CLIP = { offsetX: -110, offsetY: 30, width: 220, height: 180 };

const failures = [];
const written = [];
let browser;

function writeShot(name) {
  const path = `${dir}/${name}`;
  written.push(path);
  return path;
}

function attachDiagnostics(page, bucket) {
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
    bucket.push(`console.error: ${text}`);
  });
  page.on("pageerror", (err) => {
    bucket.push(`pageerror: ${err.message}`);
  });
}

function topClip(stageBox, viewportWidth) {
  const width = Math.min(TOP_CLIP.width, viewportWidth - 12);
  const centerX = stageBox.x + stageBox.width / 2;
  return {
    x: Math.max(
      0,
      Math.min(viewportWidth - width, Math.round(centerX - width / 2)),
    ),
    y: Math.max(0, Math.round(stageBox.y + TOP_CLIP.offsetY)),
    width,
    height: TOP_CLIP.height,
  };
}

async function capture(theme, vp, { reducedMotion = "no-preference" } = {}) {
  const label = `${theme}-${vp.label}`;
  const reduced = reducedMotion === "reduce";
  const prefix = reduced ? `${theme}-reduced-${vp.label}` : label;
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
    attachDiagnostics(page, consoleErrors);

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

    // Offscreen rendering is halted, so an offscreen stage (phones) only
    // paints its first frame after it is scrolled into view. Bring the stage
    // up first, then wait for the textured 3D frame and underlay removal.
    const stage = page.locator(STAGE_SELECTOR).first();
    const stageCount = await stage.count();
    if (stageCount === 0) {
      failures.push(`[${label}] stage element ${STAGE_SELECTOR} not found`);
    } else {
      await stage.evaluate((node, top) => {
        const rect = node.getBoundingClientRect();
        window.scrollTo(0, Math.max(0, rect.top + window.scrollY - top));
      }, STAGE_SCROLL_TOP);
    }

    // Once the first textured 3D frame renders, the static underlay must be
    // removed so there is no duplicated hardware in the stage.
    try {
      await page.waitForFunction(
        (selector) => !document.querySelector(selector),
        UNDERLAY_SELECTOR,
        { timeout: 12000 },
      );
    } catch {
      failures.push(
        `[${label}] static underlay ${UNDERLAY_SELECTOR} was not removed after the 3D canvas mounted`,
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

    if (stageCount > 0) {
      // Keep the stage near the top of the viewport so the top clamp and
      // hanger clips sit inside the visible viewport at every width.
      await stage.evaluate((node, top) => {
        const rect = node.getBoundingClientRect();
        window.scrollTo(0, Math.max(0, rect.top + window.scrollY - top));
      }, STAGE_SCROLL_TOP);
      await page.waitForTimeout(400);

      await stage.screenshot({
        path: writeShot(`stage-${prefix}.png`),
        animations: "allow",
      });

      const stageBox = await stage.boundingBox();
      if (!stageBox) throw new Error("stage has no bounding box");

      await page.screenshot({
        path: writeShot(`top-${prefix}.png`),
        clip: topClip(stageBox, vp.width),
        animations: "allow",
      });

      const clip = {
        x: Math.round(stageBox.x + stageBox.width / 2 + HANGER_CLIP.offsetX),
        y: Math.round(stageBox.y + HANGER_CLIP.offsetY),
        width: HANGER_CLIP.width,
        height: HANGER_CLIP.height,
      };
      await page.screenshot({
        path: writeShot(`hanger-${prefix}.png`),
        clip,
        animations: "allow",
      });
    }

    if (consoleErrors.length > 0) {
      failures.push(
        `[${label}] console/page errors:\n  ${consoleErrors.join("\n  ")}`,
      );
    }

    console.log(`captured ${prefix} (${reducedMotion})`);
  } catch (error) {
    failures.push(`[${label}] capture threw: ${error?.message ?? error}`);
  } finally {
    if (context) await context.close().catch(() => {});
  }
}

async function captureFallback(theme, vp, { reducedMotion = "no-preference" } = {}) {
  const label = `${theme}-${vp.label}`;
  const reduced = reducedMotion === "reduce";
  const suffix = reduced ? `${label}-reduced` : label;
  let context;
  try {
    context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 3,
      reducedMotion,
    });
    // Force the no-WebGL path while keeping localStorage/theme hydration live.
    await context.addInitScript((value) => {
      localStorage.setItem("theme", value);
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        if (String(type).toLowerCase().includes("webgl")) return null;
        return original.call(this, type, ...args);
      };
    }, theme);
    const page = await context.newPage();
    const consoleErrors = [];
    attachDiagnostics(page, consoleErrors);

    await page.goto(targetUrl, { waitUntil: "networkidle", timeout: 45000 });
    try {
      await page.waitForSelector(FALLBACK_SELECTOR, {
        state: "visible",
        timeout: 15000,
      });
    } catch {
      failures.push(
        `[${label}] static fallback ${FALLBACK_SELECTOR} did not appear without WebGL`,
      );
    }
    await page.waitForTimeout(350);

    const state = await page.evaluate(
      ({ clampSelector }) => {
        const clamp = document.querySelector(clampSelector);
        const animated = clamp
          ? [clamp, ...clamp.querySelectorAll("*")].filter(
              (node) => getComputedStyle(node).animationName !== "none",
            ).length
          : -1;
        return {
          canvas: document.querySelectorAll('canvas[data-lanyard-canvas="true"]').length,
          clamp: clamp?.getBoundingClientRect().toJSON() ?? null,
          animated,
          overflow: document.documentElement.scrollWidth - window.innerWidth,
        };
      },
      { clampSelector: CLAMP_SELECTOR },
    );

    if (state.canvas !== 0) {
      failures.push(
        `[${label}] fallback rendered a WebGL canvas (${state.canvas}) without WebGL support`,
      );
    }
    if (!state.clamp) {
      failures.push(`[${label}] static ribbon clamp ${CLAMP_SELECTOR} not found`);
    } else {
      const expectedWidth =
        vp.width < 640 ? 30 : vp.width < 768 ? 35 : vp.width < 1024 ? 37 : 38;
      if (Math.abs(state.clamp.width - expectedWidth) > 2) {
        failures.push(
          `[${label}] static ribbon clamp width ${state.clamp.width.toFixed(1)}px, expected about ${expectedWidth}px`,
        );
      }
      if (state.clamp.height < 17 || state.clamp.height > 27) {
        failures.push(
          `[${label}] static ribbon clamp height ${state.clamp.height.toFixed(1)}px outside 17-27px`,
        );
      }
      if (state.animated !== 0) {
        failures.push(
          `[${label}] static ribbon clamp must stay still, found ${state.animated} animated node(s)`,
        );
      }
    }
    if (state.overflow > 1) {
      failures.push(
        `[${label}] fallback horizontal overflow: scrollWidth exceeds innerWidth by ${state.overflow}px`,
      );
    }

    const stage = page.locator(STAGE_SELECTOR).first();
    if ((await stage.count()) === 0) {
      failures.push(`[${label}] stage element ${STAGE_SELECTOR} not found`);
    } else {
      await stage.evaluate((node, top) => {
        const rect = node.getBoundingClientRect();
        window.scrollTo(0, Math.max(0, rect.top + window.scrollY - top));
      }, STAGE_SCROLL_TOP);
      await page.waitForTimeout(300);
      await stage.screenshot({
        path: writeShot(`fallback-stage-${suffix}.png`),
        animations: "allow",
      });
      const stageBox = await stage.boundingBox();
      if (!stageBox) throw new Error("stage has no bounding box");
      await page.screenshot({
        path: writeShot(`fallback-top-${suffix}.png`),
        clip: topClip(stageBox, vp.width),
        animations: "allow",
      });
    }

    if (consoleErrors.length > 0) {
      failures.push(
        `[${label}] fallback console/page errors:\n  ${consoleErrors.join("\n  ")}`,
      );
    }

    console.log(`captured fallback ${suffix} (${reducedMotion})`);
  } catch (error) {
    failures.push(`[${label}] fallback capture threw: ${error?.message ?? error}`);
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

  // Reduced motion captures at 1280 light.
  await capture("light", widths[2], { reducedMotion: "reduce" });

  // Static no-WebGL fallback in both themes at desktop and phone widths, plus
  // one reduced-motion pass.
  for (const theme of themes) {
    for (const vp of [widths[2], widths[0]]) {
      await captureFallback(theme, vp);
    }
  }
  await captureFallback("light", widths[2], { reducedMotion: "reduce" });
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
