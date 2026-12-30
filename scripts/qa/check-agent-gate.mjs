/**
 * QA: AgentGate concept permission prompts on the n8n and FileFlow case studies.
 * Checks both themes at 320/375/768/1280, overflow, reserved slot height /
 * no caption shift, scope switches, allow/deny/undo, receipts, focus move and
 * focus rings, contrast, keyboard, reduced motion, no-JS HTML and console errors.
 * Screenshots go to the OS temp directory.
 *
 * Usage (PowerShell):
 *   $env:QA_BASE_URL="http://localhost:3123"; node scripts/qa/check-agent-gate.mjs
 */
import { mkdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { chromium } from "@playwright/test";

const baseUrl = (process.env.QA_BASE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
const outDir = path.join(os.tmpdir(), "koushik-portfolio-qa", "agent-gate");

const PAGES = [
  {
    slug: "n8n",
    path: "/projects/n8n-ai-career-platform",
    section: "#n8n-permission",
    title: "Let Ollama read the resume?",
    description: "Ollama scores each listing against the resume on this machine.",
    radios: ["This run", "This session"],
    allow: "Allow locally",
    deny: "Deny",
    allowedTitle: "Local read allowed",
    allowedOnce: "For this run only",
    allowedSession: "Until this session ends",
    deniedTitle: "Local read denied",
    deniedDescription: "No resume data read",
    note: "No resume data is read here",
  },
  {
    slug: "fileflow",
    path: "/projects/fileflow",
    section: "#fileflow-permission",
    title: "Organize this folder?",
    description: "FileFlow sorts files by type and date, and flags duplicates with SHA-256.",
    radios: ["Just once", "This session"],
    allow: "Allow",
    deny: "Deny",
    allowedTitle: "Folder access allowed",
    allowedOnce: "For this run only",
    allowedSession: "Until this session ends",
    deniedTitle: "Folder access denied",
    deniedDescription: "No folder access granted",
    note: "No files are read or touched",
  },
];

const rows = [];
const errors = [];
let browser;

function record(name, pass, measured = "") {
  rows.push({ name, pass: Boolean(pass), measured: String(measured) });
}

async function newPage({ width, theme, reducedMotion = "no-preference", js = true }) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion,
    javaScriptEnabled: js,
  });
  await context.addInitScript((value) => {
    try {
      localStorage.setItem("theme", value);
    } catch {}
  }, theme);
  const page = await context.newPage();
  page.on("pageerror", (err) => errors.push("pageerror: " + err.message));
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    const loc = msg.location()?.url ?? "";
    if (loc.includes("/_vercel/insights") || text.includes("/_vercel/insights")) return;
    errors.push("console: " + text + (loc ? " @ " + loc : ""));
  });
  return { context, page };
}

async function waitForServer() {
  let last;
  for (let i = 0; i < 20; i += 1) {
    try {
      const res = await fetch(baseUrl + "/");
      if (res.ok) return;
      last = new Error("HTTP " + res.status);
    } catch (e) {
      last = e;
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw last;
}

/* ----------------------------- colour maths ----------------------------- */
function parseColor(value) {
  const text = String(value || "").trim().toLowerCase();
  let m = /^rgba?\(([^)]+)\)$/.exec(text);
  if (m) {
    const parts = m[1].split(/[,\s\/]+/).filter(Boolean).map(Number);
    return { r: parts[0], g: parts[1], b: parts[2], a: parts[3] ?? 1 };
  }
  m = /^color\(srgb ([-\d.]+) ([-\d.]+) ([-\d.]+)(?: \/ ([-\d.]+))?\)$/.exec(text);
  if (m) {
    return {
      r: Number(m[1]) * 255,
      g: Number(m[2]) * 255,
      b: Number(m[3]) * 255,
      a: m[4] === undefined ? 1 : Number(m[4]),
    };
  }
  m = /^#([0-9a-f]{6})$/.exec(text);
  if (m) {
    const n = parseInt(m[1], 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255, a: 1 };
  }
  if (text === "transparent") return { r: 0, g: 0, b: 0, a: 0 };
  return null;
}
function composite(fg, bg) {
  const a = fg.a;
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
    a: 1,
  };
}
function luminance(c) {
  const f = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
}
function contrast(fgStr, bgStr) {
  const fg = parseColor(fgStr);
  const bg = parseColor(bgStr);
  if (!fg || !bg) return null;
  const solidBg = bg.a < 1 ? composite(bg, { r: 255, g: 255, b: 255, a: 1 }) : bg;
  const solidFg = fg.a < 1 ? composite(fg, solidBg) : fg;
  const l1 = luminance(solidFg);
  const l2 = luminance(solidBg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/* --------------------------- reveal settle ----------------------------- */
/** Waits for an enclosing AnimatedContent scroll-reveal wrapper to settle. */
async function settleReveal(page, sectionSelector, timeoutMs = 6000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const settled = await page.evaluate((sel) => {
      const section = document.querySelector(sel);
      const wrap = section?.closest("[data-animated-content]");
      if (!wrap) return true;
      const cs = getComputedStyle(wrap);
      const identity = cs.transform === "none" || cs.transform === "matrix(1, 0, 0, 1, 0, 0)";
      return (
        wrap.style.opacity === "" &&
        wrap.style.transform === "" &&
        wrap.style.filter === "" &&
        wrap.style.maskImage === "" &&
        wrap.style.getPropertyValue("--ac-wipe") === "" &&
        Number(cs.opacity) >= 0.999 &&
        identity
      );
    }, sectionSelector);
    if (settled) return true;
    await page.waitForTimeout(80);
  }
  return false;
}

/* ------------------------------- main run ------------------------------- */
async function run() {
  await mkdir(outDir, { recursive: true });
  await waitForServer();
  browser = await chromium.launch();

  // 1. Layout + reserved slot at four widths in both themes.
  for (const cfg of PAGES) {
    for (const theme of ["light", "dark"]) {
      for (const width of [320, 375, 768, 1280]) {
        const { context, page } = await newPage({ width, theme });
        await page.goto(baseUrl + cfg.path, { waitUntil: "networkidle" });
        const section = page.locator(cfg.section);
        await section.scrollIntoViewIfNeeded();
        await section.waitFor({ state: "visible" });
        await settleReveal(page, cfg.section);
        const snap = await page.evaluate((sel) => {
          const s = document.querySelector(sel);
          const gate = s?.querySelector(".agent-gate");
          const slot = s?.querySelector(".agent-gate-slot");
          const title = s?.querySelector(".agent-gate__title");
          if (!s || !gate || !slot || !title) return null;
          const g = gate.getBoundingClientRect();
          const sl = slot.getBoundingClientRect();
          return {
            overflow: document.documentElement.scrollWidth - window.innerWidth,
            gateWidth: Math.round(g.width),
            gateHeight: Math.round(g.height),
            slotHeight: Math.round(sl.height),
            gateLeft: Math.round(g.left),
            gateRight: Math.round(g.right),
            title: title.textContent?.trim() ?? "",
            inert: s.querySelector(".agent-gate__clip")?.hasAttribute("inert") ?? null,
          };
        }, cfg.section);
        const tag = cfg.slug + "/" + theme + "/" + width;
        record(tag + " gate present", Boolean(snap), JSON.stringify(snap));
        if (snap) {
          record(tag + " no horizontal overflow", snap.overflow <= 0, snap.overflow + "px");
          record(tag + " gate inside viewport", snap.gateLeft >= 0 && snap.gateRight <= width, snap.gateLeft + "-" + snap.gateRight);
          record(tag + " title", snap.title === cfg.title, snap.title);
          record(tag + " slot reserves open height", snap.slotHeight >= snap.gateHeight, snap.slotHeight + " >= " + snap.gateHeight);
        }
        if (width !== 320) {
          await section.screenshot({ path: path.join(outDir, cfg.slug + "-band-" + theme + "-" + width + ".png") });
        }
        await context.close();
      }
    }
  }

  // 2. Interaction, keyboard, focus, contrast, caption stability.
  for (const cfg of PAGES) {
    for (const theme of ["light", "dark"]) {
      const tag = cfg.slug + "/" + theme;
      const { context, page } = await newPage({ width: 1280, theme });
      await page.goto(baseUrl + cfg.path, { waitUntil: "networkidle" });
      const gate = page.locator(cfg.section + " .agent-gate");
      await gate.scrollIntoViewIfNeeded();
      await settleReveal(page, cfg.section);
      const caption = page.locator(cfg.section + " .agent-gate-slot + p");
      const title = gate.locator(".agent-gate__title");
      const desc = gate.locator(".agent-gate__description");
      const captionTopBefore = await caption.evaluate((el) => el.getBoundingClientRect().top);

      // Initial content + contrast.
      record(tag + " initial title", (await title.textContent()) === cfg.title, await title.textContent());
      record(tag + " initial description", (await desc.textContent()) === cfg.description, await desc.textContent());
      const colors = await page.evaluate((sel) => {
        const s = document.querySelector(sel);
        const pick = (selector) => {
          const el = s?.querySelector(selector);
          if (!el) return null;
          let bgEl = el;
          let bg = getComputedStyle(bgEl).backgroundColor;
          while (bgEl && (bg === "rgba(0, 0, 0, 0)" || bg === "transparent")) {
            bgEl = bgEl.parentElement;
            if (bgEl) bg = getComputedStyle(bgEl).backgroundColor;
          }
          return { color: getComputedStyle(el).color, bg };
        };
        return {
          gate: pick(".agent-gate"),
          title: pick(".agent-gate__title"),
          desc: pick(".agent-gate__description"),
          allow: pick(".agent-gate__allow"),
          deny: pick(".agent-gate__deny"),
          option: pick('.agent-gate__option[aria-checked="true"]'),
        };
      }, cfg.section);
      for (const key of ["title", "desc", "allow", "deny", "option"]) {
        const pair = colors[key];
        const ratio = pair ? contrast(pair.color, pair.bg) : null;
        record(tag + " contrast " + key + " >= 4.5", ratio !== null && ratio >= 4.5, ratio === null ? "unparsed " + JSON.stringify(pair) : ratio.toFixed(2));
      }

      // Scope keyboard: click second radio, ArrowLeft -> first, End -> second.
      await gate.getByRole("radio", { name: cfg.radios[1], exact: true }).click();
      record(tag + " scope toggle selects second", (await gate.getByRole("radio", { name: cfg.radios[1], exact: true }).getAttribute("aria-checked")) === "true");
      await gate.getByRole("radio", { name: cfg.radios[1], exact: true }).press("ArrowLeft");
      record(tag + " ArrowLeft selects first scope", (await gate.getByRole("radio", { name: cfg.radios[0], exact: true }).getAttribute("aria-checked")) === "true");
      await gate.getByRole("radio", { name: cfg.radios[0], exact: true }).press("End");
      record(tag + " End selects second scope", (await gate.getByRole("radio", { name: cfg.radios[1], exact: true }).getAttribute("aria-checked")) === "true");
      record(tag + " radiogroup labelled", (await gate.getByRole("radiogroup").getAttribute("aria-label")) !== null, await gate.getByRole("radiogroup").getAttribute("aria-label"));

      // Allow (session scope).
      await gate.getByRole("button", { name: cfg.allow, exact: true }).click();
      await page.waitForTimeout(450);
      record(tag + " allow title", (await title.textContent()) === cfg.allowedTitle, await title.textContent());
      record(tag + " allow session receipt", (await desc.textContent()) === cfg.allowedSession, await desc.textContent());
      record(tag + " focus moves to undo", (await page.evaluate(() => document.activeElement?.hasAttribute("data-agent-gate-undo"))) === true, await page.evaluate(() => document.activeElement?.getAttribute("aria-label") ?? ""));
      record(tag + " controls inert when settled", await gate.locator(".agent-gate__clip").evaluate((el) => el.hasAttribute("inert")));
      record(tag + " caption stable after allow", Math.abs((await caption.evaluate((el) => el.getBoundingClientRect().top)) - captionTopBefore) < 0.5, await caption.evaluate((el) => el.getBoundingClientRect().top));
      await page.locator(cfg.section).screenshot({ path: path.join(outDir, cfg.slug + "-allowed-" + theme + ".png") });

      // Undo restores prompt and moves focus back to a control.
      await gate.getByRole("button", { name: "Undo decision" }).click();
      await page.waitForTimeout(450);
      record(tag + " undo restores prompt", (await title.textContent()) === cfg.title, await title.textContent());
      record(tag + " undo focuses control", await page.evaluate(() => {
        const el = document.activeElement;
        return el?.getAttribute("role") === "radio" || el?.hasAttribute("data-deny") || false;
      }));
      record(tag + " caption stable after undo", Math.abs((await caption.evaluate((el) => el.getBoundingClientRect().top)) - captionTopBefore) < 0.5, await caption.evaluate((el) => el.getBoundingClientRect().top));

      // Allow (once scope): choose first scope then Allow, expect once receipt.
      await gate.getByRole("radio", { name: cfg.radios[0], exact: true }).click();
      await gate.getByRole("button", { name: cfg.allow, exact: true }).click();
      await page.waitForTimeout(450);
      record(tag + " allow once receipt", (await desc.textContent()) === cfg.allowedOnce, await desc.textContent());
      await gate.getByRole("button", { name: "Undo decision" }).click();
      await page.waitForTimeout(450);

      // Keyboard: Tab from Deny reaches Allow; Enter on Deny denies.
      await gate.getByRole("button", { name: cfg.deny, exact: true }).focus();
      await page.keyboard.press("Tab");
      const focusedText = await page.evaluate(() => document.activeElement?.textContent?.trim());
      record(tag + " Tab from Deny reaches Allow", focusedText === cfg.allow, focusedText);
      const allowRing = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el) return null;
        const cs = getComputedStyle(el);
        return { style: cs.outlineStyle, width: cs.outlineWidth, offset: cs.outlineOffset, color: cs.outlineColor };
      });
      record(tag + " Allow shows 2px focus outline", allowRing?.style === "solid" && allowRing?.width === "2px", JSON.stringify(allowRing));
      await page.locator(cfg.section).screenshot({ path: path.join(outDir, cfg.slug + "-focus-" + theme + ".png") });
      await gate.getByRole("button", { name: cfg.deny, exact: true }).focus();
      await page.keyboard.press("Enter");
      await page.waitForTimeout(450);
      record(tag + " deny title", (await title.textContent()) === cfg.deniedTitle, await title.textContent());
      record(tag + " deny description", (await desc.textContent()) === cfg.deniedDescription, await desc.textContent());
      const undoRing = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el) return null;
        const cs = getComputedStyle(el);
        return {
          undo: el.hasAttribute("data-agent-gate-undo"),
          style: cs.outlineStyle,
          width: cs.outlineWidth,
        };
      });
      record(tag + " keyboard deny moves focus to undo with outline", undoRing?.undo === true && undoRing?.style === "solid" && undoRing?.width === "2px", JSON.stringify(undoRing));
      await page.locator(cfg.section).screenshot({ path: path.join(outDir, cfg.slug + "-denied-" + theme + ".png") });
      await gate.getByRole("button", { name: "Undo decision" }).click();
      await page.waitForTimeout(450);
      record(tag + " undo after deny", (await title.textContent()) === cfg.title, await title.textContent());

      await context.close();
    }
  }

  // 3. Reduced motion: receipt renders immediately with zero clip height.
  for (const cfg of PAGES) {
    const { context, page } = await newPage({ width: 1280, theme: "light", reducedMotion: "reduce" });
    await page.goto(baseUrl + cfg.path, { waitUntil: "networkidle" });
    const gate = page.locator(cfg.section + " .agent-gate");
    await gate.scrollIntoViewIfNeeded();
    await gate.getByRole("button", { name: cfg.allow, exact: true }).click();
    const immediate = await gate.locator(".agent-gate__title").textContent();
    record(cfg.slug + " reduced motion final state immediate", immediate === cfg.allowedTitle, immediate);
    await page.waitForTimeout(100);
    const clipHeight = await gate.locator(".agent-gate__clip").evaluate((el) => el.getBoundingClientRect().height);
    record(cfg.slug + " reduced motion actions collapsed", clipHeight === 0, clipHeight + "px");
    await context.close();
  }

  // 4. No-JS: prompt copy is in the served HTML, nothing hidden or script-only.
  for (const cfg of PAGES) {
    const { context, page } = await newPage({ width: 1280, theme: "light", js: false });
    await page.goto(baseUrl + cfg.path, { waitUntil: "domcontentloaded" });
    const section = page.locator(cfg.section);
    const text = await section.innerText();
    const tag = cfg.slug + "/no-js";
    record(tag + " title in HTML", text.includes(cfg.title), text.slice(0, 80));
    record(tag + " description in HTML", text.includes(cfg.description), "description");
    record(tag + " actions in HTML", text.includes(cfg.allow) && text.includes(cfg.deny), cfg.allow + " / " + cfg.deny);
    record(tag + " scopes in HTML", text.includes(cfg.radios[0]) && text.includes(cfg.radios[1]), cfg.radios.join(" / "));
    record(tag + " illustration note", text.includes(cfg.note), cfg.note);
    record(tag + " section visible", await section.isVisible(), await section.isVisible());
    await context.close();
  }

  await browser.close();
  browser = null;

  for (const row of rows) {
    console.log((row.pass ? "PASS  " : "FAIL  ") + row.name + (row.pass ? "" : "  -> " + row.measured));
  }
  const failed = rows.filter((r) => !r.pass);
  if (errors.length) console.log("ERRORS:\n" + errors.join("\n"));
  console.log("\n" + (rows.length - failed.length) + "/" + rows.length + " checks passed. Screenshots: " + outDir);
  if (failed.length || errors.length) process.exitCode = 1;
}

try {
  await run();
} catch (err) {
  console.error(err);
  if (browser) await browser.close().catch(() => {});
  process.exitCode = 1;
}
