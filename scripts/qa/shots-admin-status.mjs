import { chromium } from "@playwright/test";
import { encode } from "next-auth/jwt";

import {
  adminMutationAllowed,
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
const mutationEnabled = adminMutationAllowed();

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

const dir = resolveOutDir("admin-status");

const widths = [
  { label: "375", width: 375, height: 900 },
  { label: "768", width: 768, height: 900 },
  { label: "1280", width: 1280, height: 1024 },
];

let browser;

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
    await page.goto(`${baseUrl}/admin/status`, {
      waitUntil: "networkidle",
    });
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({
      content:
        "nextjs-portal{display:none!important} header{position:static!important} nav[aria-label='Admin']{position:static!important}",
    });
    await page.waitForTimeout(300);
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
            path: `${dir}/build-status-${vp.label}-${theme}.png`,
            fullPage: true,
          });
          const info = await page.evaluate(() => ({
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            scrollHeight: document.documentElement.scrollHeight,
            h1: document.querySelector("h1")?.textContent ?? null,
            chips: document.querySelectorAll(
              '[role="group"][aria-label="Suggested status lines"] button',
            ).length,
          }));
          return { theme, width: vp.label, ...info, errors };
        },
      );
      overflowChecks.push(check);
    }
  }
  console.log("overflow checks:", JSON.stringify(overflowChecks, null, 2));

  // Interactions at 1280 light. Save status is a database mutation and only
  // runs when explicitly opted in against an isolated local/test database.
  const interaction = await withPage(
    "light",
    widths[2],
    "no-preference",
    async ({ page, errors }) => {
      const initial = await page.evaluate(() => {
        const checked = document.querySelector(
          'input[type="radio"]:checked',
        );
        return {
          label: document.querySelector("#status-label")?.value ?? null,
          tone: checked ? checked.value : null,
          visible:
            document.querySelector("#status-visible")?.checked ?? null,
          preview:
            document
              .querySelector(
                'section[aria-labelledby="home-cover-preview-heading"] .font-mono.font-bold',
              )
              ?.textContent?.trim() ?? null,
        };
      });

      // Presets cycles the suggestion and updates the preview + tone.
      await page
        .getByRole("button", { name: "Presets", exact: true })
        .click();
      await page.waitForTimeout(150);
      const preset = await page.evaluate(() => {
        const checked = document.querySelector(
          'input[type="radio"]:checked',
        );
        return {
          label: document.querySelector("#status-label")?.value ?? null,
          tone: checked ? checked.value : null,
          previewText:
            document
              .querySelector(
                'section[aria-labelledby="home-cover-preview-heading"] .font-mono.font-bold',
              )
              ?.textContent?.trim() ?? null,
          heading:
            document
              .querySelector("#home-cover-preview-heading")
              ?.textContent?.trim() ?? null,
        };
      });
      await page.screenshot({
        path: `${dir}/build-status-preset-1280-light.png`,
        fullPage: true,
      });

      // Inline suggestion chip fills label + tone and updates preview.
      await page
        .getByRole("button", {
          name: "Use status line: Open to Business Analyst roles",
          exact: true,
        })
        .click();
      await page.waitForTimeout(150);
      const chip = await page.evaluate(() => {
        const checked = document.querySelector(
          'input[type="radio"]:checked',
        );
        return {
          label: document.querySelector("#status-label")?.value ?? null,
          tone: checked ? checked.value : null,
          previewText:
            document
              .querySelector(
                'section[aria-labelledby="home-cover-preview-heading"] .font-mono.font-bold',
              )
              ?.textContent?.trim() ?? null,
          counter:
            document
              .querySelector("#status-label")
              ?.closest("div")
              ?.parentElement?.querySelector(".tabular-nums")
              ?.textContent?.trim() ?? null,
        };
      });
      await page.screenshot({
        path: `${dir}/build-status-chip-1280-light.png`,
        fullPage: true,
      });

      // Working suggestion also switches the lamp tone to Working.
      await page
        .getByRole("button", {
          name: "Use status line: Working at ObjectWays",
          exact: true,
        })
        .click();
      await page.waitForTimeout(150);
      const workingChip = await page.evaluate(() => {
        const checked = document.querySelector(
          'input[type="radio"]:checked',
        );
        return {
          label: document.querySelector("#status-label")?.value ?? null,
          tone: checked ? checked.value : null,
          previewText:
            document
              .querySelector(
                'section[aria-labelledby="home-cover-preview-heading"] .font-mono.font-bold',
              )
              ?.textContent?.trim() ?? null,
        };
      });

      // Tone selection via the "Closed" radio card.
      await page
        .locator('label:has(input[type="radio"][value="closed"])')
        .click();
      await page.waitForTimeout(150);
      const closedTone = await page
        .locator('input[type="radio"][value="closed"]')
        .isChecked();

      // Visibility switch off hides the status in the preview and flips the chip.
      await page.locator("#status-visible").uncheck({ force: true });
      await page.waitForTimeout(150);
      await page.screenshot({
        path: `${dir}/build-status-hidden-1280-light.png`,
        fullPage: true,
      });
      const hidden = await page.evaluate(() => ({
        hiddenChip:
          [...document.querySelectorAll("span")]
            .find((s) => s.textContent?.trim() === "Hidden")
            ?.textContent?.trim() ?? null,
        heading:
          document
            .querySelector("#home-cover-preview-heading")
            ?.textContent?.trim() ?? null,
        previewHasLabel: Boolean(
          document.querySelector(
            'section[aria-labelledby="home-cover-preview-heading"] .font-mono.font-bold',
          ),
        ),
        visible:
          document.querySelector("#status-visible")?.checked ?? null,
      }));

      // Reset restores the saved server values in the form state.
      await page.getByRole("button", { name: "Reset", exact: true }).click();
      await page.waitForTimeout(150);
      const reset = await page.evaluate(() => {
        const checked = document.querySelector(
          'input[type="radio"]:checked',
        );
        return {
          label: document.querySelector("#status-label")?.value ?? null,
          tone: checked ? checked.value : null,
          visible:
            document.querySelector("#status-visible")?.checked ?? null,
        };
      });

      let saveState = null;
      let validation = null;
      if (mutationEnabled) {
        // Save unchanged status to verify the Server Action + toast.
        await page
          .getByRole("button", { name: "Save status", exact: true })
          .first()
          .click();
        await page.waitForFunction(
          () =>
            (document.querySelector('[role="status"]')?.textContent?.trim()
              .length ?? 0) > 0 ||
            Boolean(document.querySelector('[role="alert"]')),
          undefined,
          { timeout: 20000 },
        );
        await page.waitForTimeout(150);
        saveState = await page.evaluate(() => ({
          toastText:
            document
              .querySelector('[role="status"]')
              ?.textContent?.trim() ?? null,
          alertText:
            document
              .querySelector('[role="alert"]')
              ?.textContent?.trim() ?? null,
          submitText:
            document
              .querySelector('button[type="submit"]')
              ?.textContent?.trim() ?? null,
        }));
        await page.screenshot({
          path: `${dir}/build-status-saved-1280-light.png`,
          fullPage: true,
        });

        // Empty label triggers validation, error copy and focus.
        await page.waitForFunction(
          () =>
            (document.querySelector('[role="status"]')?.textContent?.trim()
              .length ?? 0) === 0,
          undefined,
          { timeout: 9000 },
        );
        await page.locator("#status-label").fill("");
        await page
          .getByRole("button", { name: "Save status", exact: true })
          .first()
          .click();
        await page.waitForTimeout(250);
        validation = await page.evaluate(() => ({
          labelError:
            document.querySelector("#status-label-error")?.textContent?.trim() ??
            null,
          focusedId: document.activeElement?.id ?? null,
          alert:
            document
              .querySelector('[role="alert"]')
              ?.textContent?.trim() ?? null,
          ariaInvalid:
            document
              .querySelector("#status-label")
              ?.getAttribute("aria-invalid") ?? null,
        }));
        await page.screenshot({
          path: `${dir}/build-status-error-1280-light.png`,
          fullPage: true,
        });

        // Reset for any later runs.
        await page
          .getByRole("button", { name: "Reset", exact: true })
          .click();
      }

      return {
        initial,
        preset,
        chip,
        workingChip,
        closedTone,
        hidden,
        reset,
        saveState,
        validation,
        errors,
      };
    },
  );
  console.log(
    "interaction check:",
    JSON.stringify({ mutationEnabled, ...interaction }, null, 2),
  );

  // Reduced motion and mobile interaction check.
  const reduced = await withPage(
    "light",
    widths[0],
    "reduce",
    async ({ page, errors }) => {
      await page.screenshot({
        path: `${dir}/build-status-375-light-reduced.png`,
        fullPage: true,
      });
      const info = await page.evaluate(() => {
        const progress = document.querySelector(".bg-link.h-full");
        const card = document.querySelector("section");
        return {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          runningAnimations: document.getAnimations().length,
          progressTransition: progress
            ? getComputedStyle(progress).transitionDuration
            : null,
          cardShadowTransition: card
            ? getComputedStyle(card).transitionDuration
            : null,
        };
      });
      return { ...info, errors };
    },
  );
  console.log("mobile reduced check:", JSON.stringify(reduced));

  // Keyboard tab order and visible focus at 1280.
  const tabStops = await withPage(
    "light",
    widths[2],
    "no-preference",
    async ({ page }) => {
      await page.evaluate(() => {
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
      });
      const stops = [];
      for (let i = 0; i < 24; i += 1) {
        await page.keyboard.press("Tab");
        const info = await page.evaluate(() => {
          const el = document.activeElement;
          if (!(el instanceof HTMLElement)) return null;
          const style = getComputedStyle(el);
          const rect = el.getBoundingClientRect();
          const label = el.closest("label");
          const labelStyle = label ? getComputedStyle(label) : null;
          return {
            tag: el.tagName,
            id: el.id || null,
            type: el.getAttribute("type") ?? null,
            text: (el.getAttribute("aria-label") || el.textContent || "")
              .trim()
              .replace(/\s+/g, " ")
              .slice(0, 52),
            outline: `${style.outlineStyle} ${style.outlineWidth}`,
            labelRing: labelStyle?.boxShadow ?? null,
            size: `${Math.round(rect.width)}x${Math.round(rect.height)}`,
          };
        });
        stops.push(info);
      }
      return stops;
    },
  );
  console.log("tab stops:", JSON.stringify(tabStops));
} finally {
  if (browser) await browser.close();
}
