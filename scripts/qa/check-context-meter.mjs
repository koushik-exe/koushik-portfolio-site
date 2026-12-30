/**
 * QA: n8n case study "Context budget" band (adapted React Bits ContextMeter).
 * Checks SSR/no-JS open state, both themes at 320/375/768/1024/1280 layout
 * and reserved column / caption stability, expand/collapse, hover/focus/pin
 * breakdown, Escape focus return, keyboard focus rings, target sizes, AA
 * contrast, reduced motion (including live change), honesty copy and console
 * errors. Screenshots go to the OS temp directory.
 *
 * Usage (PowerShell):
 *   $env:QA_BASE_URL="http://localhost:3123"; node scripts/qa/check-context-meter.mjs
 */
import path from "node:path";
import { chromium } from "@playwright/test";

import { resolveBaseUrl, resolveOutDir } from "./lib/qa-paths.mjs";

const baseUrl = resolveBaseUrl();
const outDir = resolveOutDir("context-meter");
const PATH = "/projects/n8n-ai-career-platform";
const SECTION = "#n8n-context-budget";
const WIDTHS = [320, 375, 768, 1024, 1280];
const THEMES = ["light", "dark"];

const COPY = {
  eyebrow: "Illustration · concept context budget",
  heading: "How a resume and listing could share a context window",
  body: "In the scoring stage, Ollama reads each listing against the resume locally. This concept shows how a prompt, a resume extract, a job listing and scoring instructions could share one fixed token budget; the counts are synthetic and it is not a screen from the workflow.",
  title: "Illustration context window",
  note: "Synthetic token counts for a 10,000-token illustration budget. Not the model's limit or captured usage.",
  toggleLabel: "Illustration context window, 7,800 of 10,000 tokens used",
  groupLabel: "Illustration context window breakdown",
  compact: "78% used",
  total: "7,800 / 10,000 tokens",
  available: "2,200 tokens",
  items: [
    { label: "Prompt rules", count: "1,200", tokens: 1200, percent: "12%" },
    { label: "Resume extract", count: "2,400", tokens: 2400, percent: "24%" },
    { label: "Job listing", count: "3,100", tokens: 3100, percent: "31%" },
    { label: "Scoring instructions", count: "1,100", tokens: 1100, percent: "11%" },
  ],
};
const BANNED = ["8,192", "128,000", "128000", "measured usage", "captured usage:"];

const rows = [];
const errors = [];
let browser;

function record(name, pass, measured = "") {
  rows.push({ name, pass: Boolean(pass), measured: String(measured) });
}

async function newPage({ width, theme = "light", reducedMotion = "no-preference", js = true, label = "" }) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion,
    javaScriptEnabled: js,
  });
  if (js) {
    await context.addInitScript((value) => {
      try {
        localStorage.setItem("theme", value);
      } catch {}
    }, theme);
  }
  const page = await context.newPage();
  page.on("pageerror", (err) => errors.push((label ? "[" + label + "] " : "") + "pageerror: " + err.message));
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    const loc = msg.location()?.url ?? "";
    if (loc.includes("/_vercel/insights") || text.includes("/_vercel/insights")) return;
    errors.push((label ? "[" + label + "] " : "") + "console: " + text + (loc ? " @ " + loc : ""));
  });
  return { context, page };
}

async function waitForServer() {
  let last;
  for (let i = 0; i < 20; i += 1) {
    try {
      const res = await fetch(baseUrl + PATH);
      if (res.ok) return;
      last = new Error("HTTP " + res.status);
    } catch (e) {
      last = e;
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw last;
}

async function focusByTab(page, selector, max = 140) {
  for (let i = 0; i < max; i += 1) {
    const hit = await page.evaluate((sel) => document.activeElement?.matches?.(sel) ?? false, selector);
    if (hit) return true;
    await page.keyboard.press("Tab");
  }
  return false;
}

/* ----------------------------- page probes ----------------------------- */

function probeLayout(SECTION) {
  const s = document.querySelector(SECTION);
  if (!s) return { missing: "section" };
  const meter = s.querySelector(".context-meter");
  const panel = s.querySelector(".context-meter__panel");
  const toggle = s.querySelector(".context-meter__toggle");
  const clip = s.querySelector(".context-meter__clip");
  if (!meter || !panel || !toggle || !clip) return { missing: "component" };
  const note = meter.nextElementSibling;
  const rect = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
  };
  const clipInfo = (el) => (el ? { sw: el.scrollWidth, cw: el.clientWidth, sh: el.scrollHeight, ch: el.clientHeight } : null);
  const unclipped = (el) => {
    const c = clipInfo(el);
    const r = rect(el);
    return c && r ? { sw: c.sw - c.cw, sh: c.sh - c.ch, left: r.left, right: r.right, top: r.top, bottom: r.bottom } : null;
  };
  const eyebrowEl = s.querySelector("span.inline-flex");
  const headingEl = s.querySelector("h2");
  const bodyEl = headingEl?.nextElementSibling;
  const rows = Array.from(s.querySelectorAll(".context-meter__row")).map((row) => {
    const label = row.querySelector(".context-meter__item");
    const count = row.querySelector(".context-meter__count");
    const swatch = row.querySelector(".context-meter__swatch");
    const fill = row.querySelector(".context-meter__fill");
    const bar = row.querySelector(".context-meter__bar");
    const lc = clipInfo(label);
    const cc = clipInfo(count);
    return {
      label: label?.textContent?.trim() ?? "",
      count: count?.textContent?.trim() ?? "",
      ariaLabel: row.getAttribute("aria-label") ?? "",
      tag: row.tagName,
      type: row.getAttribute("type"),
      pressed: row.getAttribute("aria-pressed"),
      active: row.hasAttribute("data-active"),
      tag: row.tagName,
      type: row.getAttribute("type"),
      rect: rect(row),
      labelClip: lc ? lc.sw - lc.cw : null,
      countClip: cc ? cc.sw - cc.cw : null,
      barDisplay: bar ? getComputedStyle(bar).display : null,
      swatchBg: swatch ? getComputedStyle(swatch).backgroundColor : null,
      fillBg: fill ? getComputedStyle(fill).backgroundColor : null,
      fillWidth: fill ? rect(fill).width : null,
    };
  });
  const lines = Array.from(s.querySelectorAll(".context-meter__dial svg line"));
  const detail = s.querySelector(".context-meter__detail");
  const compact = s.querySelector(".context-meter__compact");
  const sub = s.querySelector(".context-meter__sub");
  const detailName = detail?.querySelector(".context-meter__name");
  const percent = s.querySelector(".context-meter__percent");
  const remaining = s.querySelector(".context-meter__remaining");
  const noteStyle = note ? getComputedStyle(note) : null;
  const nr = rect(note);
  return {
    missing: null,
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    sOverflow: s.scrollWidth - s.clientWidth,
    stageOverflow: meter.scrollWidth - meter.clientWidth,
    panelOverflow: panel.scrollWidth - panel.clientWidth,
    rects: {
      section: rect(s),
      meter: rect(meter),
      col: rect(meter.parentElement),
      panel: rect(panel),
      toggle: rect(toggle),
      clip: rect(clip),
      note: nr,
      percent: rect(percent),
      detail: rect(detail),
      compact: rect(compact),
    },
    copy: {
      eyebrow: eyebrowEl?.textContent?.trim() ?? "",
      heading: headingEl?.textContent?.trim() ?? "",
      body: bodyEl?.textContent?.trim() ?? "",
      note: note?.textContent?.trim() ?? "",
      toggleLabel: toggle.getAttribute("aria-label") ?? "",
      groupLabel: s.querySelector(".context-meter__list")?.getAttribute("aria-label") ?? "",
      detailName: detailName?.textContent?.trim() ?? "",
      detailSub: sub?.textContent?.trim() ?? "",
      percent: percent?.textContent?.trim() ?? "",
      compact: compact?.textContent?.trim() ?? "",
      remaining: remaining ? Array.from(remaining.children).map((c) => c.textContent.trim()) : [],
    },
    sem: {
      sectionLabelledBy: s.getAttribute("aria-labelledby"),
      headingId: headingEl?.id ?? null,
      sectionTag: s.tagName,
      groupRole: s.querySelector(".context-meter__list")?.getAttribute("role") ?? null,
      toggleExpanded: toggle.getAttribute("aria-expanded"),
      toggleControls: toggle.getAttribute("aria-controls") ?? null,
      toggleDescribedBy: toggle.getAttribute("aria-describedby") ?? null,
      groupDescribedBy: s.querySelector(".context-meter__list")?.getAttribute("aria-describedby") ?? null,
      noteId: note?.id ?? null,
      clipId: clip.id,
      clipAriaHidden: clip.getAttribute("aria-hidden"),
      clipInert: clip.hasAttribute("inert"),
      listTag: s.querySelector(".context-meter__list")?.tagName ?? null,
      rowsType: rows.every((r) => r.tag === "BUTTON" && r.type === "button"),
      dialAriaHidden: s.querySelector(".context-meter__dial")?.getAttribute("aria-hidden") ?? null,
      chevronAriaHidden: s.querySelector(".context-meter__chevron")?.getAttribute("aria-hidden") ?? null,
    },
    rows,
    dial: {
      count: lines.length,
      strokeWidth: lines[0]?.getAttribute("stroke-width") ?? null,
      lit: lines.filter((l) => Number(getComputedStyle(l).opacity) >= 0.95).length,
      dim: lines.filter((l) => Number(getComputedStyle(l).opacity) < 0.5).length,
    },
    opacities: {
      detail: detail ? getComputedStyle(detail).opacity : null,
      compact: compact ? getComputedStyle(compact).opacity : null,
      percent: percent ? getComputedStyle(percent).opacity : null,
      clip: clip ? getComputedStyle(clip).opacity : null,
    },
    clips: {
      eyebrow: unclipped(eyebrowEl),
      heading: unclipped(headingEl),
      body: unclipped(bodyEl),
      note: unclipped(note),
      detailName: unclipped(detailName),
      detailSub: unclipped(sub),
      percent: unclipped(percent),
    },
    noteVisible: Boolean(
      note &&
        nr &&
        nr.width > 0 &&
        nr.height > 0 &&
        noteStyle.visibility === "visible" &&
        noteStyle.display !== "none" &&
        Number(noteStyle.opacity) > 0.99,
    ),
    sectionText: s.innerText || "",
  };
}

function probeState(SECTION) {
  const s = document.querySelector(SECTION);
  if (!s) return null;
  const meter = s.querySelector(".context-meter");
  const panel = s.querySelector(".context-meter__panel");
  const toggle = s.querySelector(".context-meter__toggle");
  const clip = s.querySelector(".context-meter__clip");
  const detail = s.querySelector(".context-meter__detail");
  const compact = s.querySelector(".context-meter__compact");
  const percent = s.querySelector(".context-meter__percent");
  const note = meter.nextElementSibling;
  const rect = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
  };
  const lines = Array.from(s.querySelectorAll(".context-meter__dial svg line"));
  const active = document.activeElement;
  const rows = Array.from(s.querySelectorAll(".context-meter__row")).map((row, index) => ({
    index,
    pressed: row.getAttribute("aria-pressed"),
    active: row.hasAttribute("data-active"),
    fillOpacity: Number(getComputedStyle(row.querySelector(".context-meter__fill")).opacity),
  }));
  const running = meter.getAnimations({ subtree: true }).filter((a) => a.playState === "running");
  return {
    expanded: toggle.getAttribute("aria-expanded"),
    toggleLabel: toggle.getAttribute("aria-label"),
    clipInert: clip.hasAttribute("inert"),
    clipAriaHidden: clip.getAttribute("aria-hidden"),
    clipH: rect(clip).height,
    panelW: rect(panel).width,
    panelH: rect(panel).height,
    meterW: rect(meter).width,
    colH: rect(note.parentElement).height,
    cardToNote: rect(note).top - rect(panel).bottom,
    noteDocTop: rect(note).top + window.scrollY,
    belowDocTop: (() => {
      const below = s.parentElement?.hasAttribute("data-animated-content") ? s.parentElement.nextElementSibling : s.nextElementSibling;
      if (!below) return 0;
      // Layout top, not the visual rect: an off-screen replay wrapper may carry a reveal transform.
      let top = 0;
      let node = below;
      while (node) {
        top += node.offsetTop;
        node = node.offsetParent;
      }
      return top;
    })(),
    toggleH: rect(toggle).height,
    detailOpacity: Number(getComputedStyle(detail).opacity),
    compactOpacity: Number(getComputedStyle(compact).opacity),
    percentOpacity: Number(getComputedStyle(percent).opacity),
    detailName: detail.querySelector(".context-meter__name").textContent.trim(),
    detailSub: s.querySelector(".context-meter__sub").textContent.trim(),
    percent: percent.textContent.trim(),
    compact: compact.textContent.trim(),
    rows,
    dial: {
      lit: lines.filter((l) => Number(getComputedStyle(l).opacity) >= 0.95).length,
      dim: lines.filter((l) => Number(getComputedStyle(l).opacity) < 0.5).length,
      emphatic: lines.filter((l) => Number(l.getAttribute("y2")) >= 14.9).length,
    },
    activeTag: active?.tagName ?? null,
    activeClass: String(active?.className ?? ""),
    activeAriaLabel: active?.getAttribute("aria-label") ?? null,
    activeInToggle: Boolean(active?.closest?.(".context-meter__toggle")),
    activeInRow: Boolean(active?.closest?.(".context-meter__row")),
    running: running.length,
    longRunning: running.filter((a) => Number(a.effect?.getTiming?.().duration) > 50).length,
    transitions: {
      row: parseFloat(getComputedStyle(s.querySelector(".context-meter__row")).transitionDuration) || 0,
    },
  };
}

function probeColors(SECTION) {
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const px = (layers) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, 1, 1);
    for (const c of layers) {
      ctx.fillStyle = "#000";
      ctx.fillStyle = c;
      ctx.fillRect(0, 0, 1, 1);
    }
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return { r: d[0], g: d[1], b: d[2] };
  };
  const lum = (c) => {
    const f = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  };
  const ratio = (a, b) => {
    const l1 = lum(a);
    const l2 = lum(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };
  const chain = (el) => {
    const out = [];
    let cur = el;
    while (cur) {
      out.unshift(getComputedStyle(cur).backgroundColor);
      cur = cur.parentElement;
    }
    return out;
  };
  const elRatio = (el) => {
    if (!el) return null;
    const ch = chain(el);
    return Number(ratio(px([...ch, getComputedStyle(el).color]), px(ch)).toFixed(2));
  };
  const s = document.querySelector(SECTION);
  if (!s) return null;
  const headingEl = s.querySelector("h2");
  const bodyEl = headingEl?.nextElementSibling;
  const rows = Array.from(s.querySelectorAll(".context-meter__row")).map((row) => ({
    label: row.querySelector(".context-meter__item")?.textContent?.trim() ?? "",
    active: row.hasAttribute("data-active"),
    labelRatio: elRatio(row.querySelector(".context-meter__item")),
    countRatio: elRatio(row.querySelector(".context-meter__count")),
  }));
  return {
    copy: {
      eyebrow: elRatio(s.querySelector("span.inline-flex")),
      heading: elRatio(headingEl),
      body: elRatio(bodyEl),
      note: elRatio(s.querySelector(".context-meter + p")),
    },
    meter: {
      detailName: elRatio(s.querySelector(".context-meter__detail .context-meter__name")),
      sub: elRatio(s.querySelector(".context-meter__sub")),
      percent: elRatio(s.querySelector(".context-meter__percent")),
      remaining: Array.from(s.querySelectorAll(".context-meter__remaining span")).map(elRatio),
    },
    rows,
  };
}

function probeFocus() {
  const el = document.activeElement;
  if (!el) return null;
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const px = (layers) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, 1, 1);
    for (const c of layers) {
      ctx.fillStyle = "#000";
      ctx.fillStyle = c;
      ctx.fillRect(0, 0, 1, 1);
    }
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return { r: d[0], g: d[1], b: d[2] };
  };
  const lum = (c) => {
    const f = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  };
  const ratio = (a, b) => {
    const l1 = lum(a);
    const l2 = lum(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };
  const chainFrom = (start) => {
    const out = [];
    let cur = start;
    while (cur) {
      out.unshift(getComputedStyle(cur).backgroundColor);
      cur = cur.parentElement;
    }
    return out;
  };
  const cs = getComputedStyle(el);
  const offset = parseFloat(cs.outlineOffset) || 0;
  const inset = offset < 0;
  const backdrop = inset ? chainFrom(el) : chainFrom(el.parentElement);
  const ring = [...backdrop, cs.outlineColor];
  return {
    tag: el.tagName,
    cls: String(el.className),
    text: el.textContent?.trim() ?? "",
    ariaLabel: el.getAttribute("aria-label"),
    focusVisible: el.matches(":focus-visible"),
    outlineStyle: cs.outlineStyle,
    outlineWidth: cs.outlineWidth,
    outlineOffset: cs.outlineOffset,
    ringContrast: Number(ratio(px(ring), px(backdrop)).toFixed(2)),
    insideToggle: Boolean(el.closest?.(".context-meter__toggle")),
    insideRow: Boolean(el.closest?.(".context-meter__row")),
  };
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
  await waitForServer();
  browser = await chromium.launch();

  // 1. Layout, copy, semantics, targets, clipping, overflow, contrast + screenshots.
  for (const theme of THEMES) {
    for (const width of WIDTHS) {
      const tag = "layout/" + theme + "/" + width;
      const { context, page } = await newPage({ width, theme, label: tag });
      await page.goto(baseUrl + PATH, { waitUntil: "networkidle" });
      const section = page.locator(SECTION);
      await section.scrollIntoViewIfNeeded();
      await page.waitForTimeout(350);
      await settleReveal(page, SECTION);
      const p = await page.evaluate(probeLayout, SECTION);
      record(tag + " section + component present", Boolean(p && !p.missing), JSON.stringify(p && p.missing ? p : "ok"));
      if (p && !p.missing) {
        const copyOk =
          p.copy.eyebrow === COPY.eyebrow &&
          p.copy.heading === COPY.heading &&
          p.copy.body === COPY.body &&
          p.copy.note === COPY.note &&
          p.copy.toggleLabel === COPY.toggleLabel &&
          p.copy.groupLabel === COPY.groupLabel &&
          p.copy.detailName === COPY.title &&
          p.copy.detailSub === COPY.total &&
          p.copy.percent === "78%" &&
          p.copy.compact === COPY.compact;
        record(tag + " exact eyebrow/heading/body/note + meter copy", copyOk, JSON.stringify(p.copy));

        record(
          tag + " section/group/toggle/panel semantics",
          p.sem.sectionLabelledBy === "n8n-context-budget-heading" &&
            p.sem.headingId === "n8n-context-budget-heading" &&
            p.sem.sectionTag === "SECTION" &&
            p.sem.groupRole === "group" &&
            p.sem.toggleExpanded === "true" &&
            p.sem.toggleControls === p.sem.clipId &&
            p.sem.toggleDescribedBy === "n8n-context-budget-note" &&
            p.sem.groupDescribedBy === "n8n-context-budget-note" &&
            p.sem.noteId === "n8n-context-budget-note" &&
            p.sem.clipAriaHidden === "false" &&
            p.sem.clipInert === false &&
            p.sem.dialAriaHidden === "true" &&
            p.sem.chevronAriaHidden === "true" &&
            p.sem.rowsType === true,
          JSON.stringify(p.sem),
        );

        const labelsOk = p.rows.length === 4 && p.rows.every((r, i) => r.label === COPY.items[i].label && r.count === COPY.items[i].count && r.ariaLabel === COPY.items[i].label + ", " + COPY.items[i].count + " tokens");
        record(tag + " four breakdown rows with labels, counts and token units", labelsOk, JSON.stringify(p.rows.map((r) => r.label + ":" + r.count + ":" + r.ariaLabel)));
        record(
          tag + " initial open: no row pinned, all rows 44px+",
          p.rows.every((r) => r.pressed === "false" && r.rect.height >= 43.5 && r.rect.width > 0),
          JSON.stringify(p.rows.map((r) => ({ p: r.pressed, w: Number(r.rect.width.toFixed(1)), h: Number(r.rect.height.toFixed(1)) }))),
        );
        record(
          tag + " rows unclipped + untruncated labels/counts",
          p.rows.every((r) => r.labelClip <= 1.5 && r.countClip <= 1.5),
          p.rows.map((r) => r.label + ":label " + r.labelClip + "/count " + r.countClip).join(", "),
        );
        record(
          tag + " dial has 48 segments, all lit with four swatch/fill colours",
          p.dial.count === 48 && p.dial.lit === 48 && p.dial.dim === 0 && p.rows.every((r) => r.swatchBg === r.fillBg) && new Set(p.rows.map((r) => r.fillBg)).size === 4,
          JSON.stringify({ dial: p.dial, colors: p.rows.map((r) => r.fillBg) }),
        );
        record(
          tag + " available + compact readings",
          p.copy.remaining.join(" | ") === "Available | " + COPY.available &&
            p.copy.compact === COPY.compact &&
            Number(p.opacities.detail) > 0.99 &&
            Number(p.opacities.compact) < 0.01 &&
            Number(p.opacities.percent) > 0.99,
          JSON.stringify({ remaining: p.copy.remaining, compact: p.copy.compact, opacities: p.opacities }),
        );

        record(
          tag + " no horizontal overflow (page/section/stage/panel)",
          p.overflow <= 0 && p.sOverflow <= 1 && p.stageOverflow <= 1 && p.panelOverflow <= 1,
          JSON.stringify({ page: p.overflow, section: p.sOverflow, stage: p.stageOverflow, panel: p.panelOverflow }),
        );
        const mr = p.rects.meter;
        const cr = p.rects.col;
        const sr = p.rects.section;
        record(
          tag + " component fits column + viewport",
          mr.width > 0 &&
            mr.left >= cr.left - 0.5 &&
            mr.right <= cr.right + 0.5 &&
            mr.left >= sr.left - 0.5 &&
            mr.right <= sr.right + 0.5 &&
            mr.left >= -0.5 &&
            mr.right <= width + 0.5 &&
            mr.width <= cr.width + 0.5,
          JSON.stringify({ meter: [mr.left, mr.right, mr.width], col: [cr.left, cr.right, cr.width] }),
        );
        const col = p.rects.col;
        const pn = p.rects.panel;
        const noteGap = p.rects.note.top - pn.bottom;
        record(
          tag + " column reserves expanded height; caption 12px under card",
          col.height >= pn.height + p.rects.note.height + 12 - 1 &&
            noteGap >= 8 &&
            noteGap <= 16 &&
            pn.bottom <= p.rects.note.top &&
            p.rects.note.bottom <= col.bottom + 0.5,
          JSON.stringify({ colH: Number(col.height.toFixed(1)), panelH: Number(pn.height.toFixed(1)), noteH: Number(p.rects.note.height.toFixed(1)), noteGap: Number(noteGap.toFixed(1)), slack: Number((col.height - pn.height - p.rects.note.height - 12).toFixed(1)) }),
        );
        record(
          tag + " toggle target >= 44px",
          p.rects.toggle.height >= 43.5 && p.rects.toggle.width >= 43.5,
          JSON.stringify({ w: Number(p.rects.toggle.width.toFixed(1)), h: Number(p.rects.toggle.height.toFixed(1)) }),
        );
        record(
          tag + " caption visible with exact note",
          p.noteVisible && p.copy.note === COPY.note && p.rects.note.left >= -0.5 && p.rects.note.right <= width + 0.5,
          JSON.stringify({ visible: p.noteVisible, note: p.rects.note && [p.rects.note.left, p.rects.note.right, p.rects.note.height] }),
        );

        const clipKeys = ["eyebrow", "heading", "body", "note", "detailName", "detailSub", "percent"];
        const copyClipOk = clipKeys.every((k) => {
          const c = p.clips[k];
          return c && (k === "percent" || (c.sw <= 1.5 && c.sh <= 2)) && c.left >= -0.5 && c.right <= width + 0.5;
        });
        record(
          tag + " copy + readings not clipped",
          copyClipOk,
          clipKeys.map((k) => k + ":" + (p.clips[k] ? p.clips[k].sw.toFixed(1) + "/" + p.clips[k].sh.toFixed(1) : "null")).join(", "),
        );

        const lower = p.sectionText.toLowerCase();
        const bannedFound = BANNED.filter((b) => lower.includes(b.toLowerCase()));
        record(
          tag + " honesty copy present",
          p.copy.eyebrow === COPY.eyebrow &&
            lower.includes("counts are synthetic") &&
            lower.includes("not a screen from the workflow") &&
            lower.includes("synthetic token counts") &&
            lower.includes("not the model's limit or captured usage"),
          "illustration labels present",
        );
        record(tag + " no banned or measured-token copy in section", bannedFound.length === 0, bannedFound.join(", "));

        const colors = await page.evaluate(probeColors, SECTION);
        const colorFails = [];
        for (const [name, value] of Object.entries(colors.copy)) if (!(value >= 4.5)) colorFails.push("copy." + name + "=" + value);
        for (const [name, value] of Object.entries(colors.meter)) {
          if (Array.isArray(value)) value.forEach((v, i) => { if (!(v >= 4.5)) colorFails.push("meter." + name + "[" + i + "]=" + v); });
          else if (!(value >= 4.5)) colorFails.push("meter." + name + "=" + value);
        }
        for (const r of colors.rows) {
          if (!(r.labelRatio >= 4.5)) colorFails.push("row." + r.label + ".label=" + r.labelRatio);
          if (!(r.countRatio >= 4.5)) colorFails.push("row." + r.label + ".count=" + r.countRatio);
        }
        record(tag + " AA contrast for text in both themes", colorFails.length === 0, colorFails.length ? colorFails.join(", ") : "all >= 4.5");

        await section.screenshot({ path: path.join(outDir, "layout-" + theme + "-" + width + ".png") });
      }
      await context.close();
    }
  }

  // 2. Interaction, keyboard, pin/hover/focus, Escape focus return and focus rings.
  for (const theme of THEMES) {
    const tag = "interact/" + theme;
    const { context, page } = await newPage({ width: 1280, theme, label: tag });
    await page.goto(baseUrl + PATH, { waitUntil: "networkidle" });
    const section = page.locator(SECTION);
    const toggle = section.locator(".context-meter__toggle");
    const rowLoc = section.locator(".context-meter__row");
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await settleReveal(page, SECTION);

    const init = await page.evaluate(probeState, SECTION);
    const initialColH = init.colH;
    const initialBelowTop = init.belowDocTop;
    const initialCardToNote = init.cardToNote;
    record(tag + " initial open at 78% with no dimming", init.expanded === "true" && init.detailName === COPY.title && init.detailSub === COPY.total && init.percent === "78%" && init.dial.lit === 48 && init.dial.dim === 0 && init.running === 0, JSON.stringify({ expanded: init.expanded, detail: init.detailName + " / " + init.detailSub, percent: init.percent, dial: init.dial, running: init.running }));

    // Keyboard focus reaches the toggle with a visible ring.
    const reachedToggle = await focusByTab(page, ".context-meter__toggle");
    const toggleFocus = await page.evaluate(probeFocus);
    record(
      tag + " toggle reachable by keyboard with 2px --ring focus ring",
      reachedToggle &&
        toggleFocus?.focusVisible === true &&
        toggleFocus.insideToggle === true &&
        toggleFocus.outlineStyle === "solid" &&
        parseFloat(toggleFocus.outlineWidth) >= 1.9 &&
        parseFloat(toggleFocus.outlineOffset) >= 1.9 &&
        toggleFocus.ringContrast >= 3,
      JSON.stringify(toggleFocus),
    );

    // Mouse hover previews one item and dims the rest of the dial.
    await rowLoc.nth(1).hover();
    await page.waitForTimeout(420);
    const hover = await page.evaluate(probeState, SECTION);
    record(
      tag + " hover previews Resume extract: 24%, 2,400 tokens, dimmed dial",
      hover.detailName === "Resume extract" && hover.detailSub === "2,400 tokens" && hover.percent === "24%" &&
        hover.dial.dim > 0 && hover.dial.lit + hover.dial.dim === 48 && hover.rows[1].active === true &&
        hover.rows.some((r, i) => i !== 1 && r.fillOpacity < 0.5) && hover.rows[1].fillOpacity === 1,
      JSON.stringify({ detail: hover.detailName + " / " + hover.detailSub, percent: hover.percent, dial: hover.dial, fills: hover.rows.map((r) => r.fillOpacity) }),
    );
    const activeColors = await page.evaluate(probeColors, SECTION);
    const activeRatioOk = activeColors.rows.every((r) => r.labelRatio >= 4.5 && r.countRatio >= 4.5);
    record(tag + " AA contrast on active/hover row", activeRatioOk, JSON.stringify(activeColors.rows));

    await section.locator("h2").hover();
    await page.waitForTimeout(500);
    const cleared = await page.evaluate(probeState, SECTION);
    record(
      tag + " leaving list restores total 78% and all rows",
      cleared.detailName === COPY.title && cleared.detailSub === COPY.total && cleared.percent === "78%" && cleared.dial.dim === 0 && cleared.dial.lit === 48 && cleared.rows.every((r) => !r.active && r.fillOpacity > 0.99),
      JSON.stringify({ detail: cleared.detailName + " / " + cleared.detailSub, percent: cleared.percent, dial: cleared.dial, fills: cleared.rows.map((r) => r.fillOpacity) }),
    );

    // Tab from the toggle into the first row: focus-visible preview + ring.
    await toggle.focus();
    await page.keyboard.press("Tab");
    await page.waitForTimeout(380);
    const rowFocus = await page.evaluate(probeFocus);
    const focusRow = await page.evaluate(probeState, SECTION);
    record(
      tag + " Tab moves to row 1; focus previews Prompt rules with 2px ring",
      rowFocus?.focusVisible === true && rowFocus.insideRow === true && parseFloat(rowFocus.outlineWidth) >= 1.9 && parseFloat(rowFocus.outlineOffset) >= 1.9 && rowFocus.ringContrast >= 3 &&
        focusRow.detailName === "Prompt rules" && focusRow.detailSub === "1,200 tokens" && focusRow.percent === "12%" && focusRow.rows[0].active === true,
      JSON.stringify({ focus: rowFocus, state: { detail: focusRow.detailName + " / " + focusRow.detailSub, percent: focusRow.percent } }),
    );

    // Pin a different row with pointer, leave it, and confirm it stays chosen.
    await rowLoc.nth(2).click();
    await section.locator("h2").hover();
    await page.waitForTimeout(380);
    const pinned = await page.evaluate(probeState, SECTION);
    record(
      tag + " click pins Job listing after pointer leaves",
      pinned.detailName === "Job listing" && pinned.detailSub === "3,100 tokens" && pinned.percent === "31%" && pinned.rows[2].pressed === "true" && pinned.rows.filter((r) => r.pressed === "true").length === 1,
      JSON.stringify({ detail: pinned.detailName + " / " + pinned.detailSub, percent: pinned.percent, pressed: pinned.rows.map((r) => r.pressed) }),
    );

    // Escape closes, resets the pin and returns focus to the toggle.
    await page.keyboard.press("Escape");
    await page.waitForTimeout(800);
    const closed = await page.evaluate(probeState, SECTION);
    record(
      tag + " Escape closes, unpins, collapses to 168px pill and restores 78%",
      closed.expanded === "false" && closed.clipInert === true && closed.clipAriaHidden === "true" &&
        Math.abs(closed.panelW - 168) <= 1 && Math.abs(closed.panelH - 56) <= 2 && closed.clipH <= 0.5 &&
        closed.detailOpacity < 0.01 && closed.compactOpacity > 0.99 && closed.percentOpacity < 0.01 &&
        closed.compact === COPY.compact && closed.rows.every((r) => r.pressed === "false" && !r.active) &&
        closed.dial.lit === 48 && closed.dial.dim === 0,
      JSON.stringify({ expanded: closed.expanded, panel: [Number(closed.panelW.toFixed(1)), Number(closed.panelH.toFixed(1))], clipH: Number(closed.clipH.toFixed(2)), opacities: [closed.detailOpacity, closed.compactOpacity, closed.percentOpacity], pressed: closed.rows.map((r) => r.pressed) }),
    );
    const focusAfterEscape = await page.evaluate(probeFocus);
    record(
      tag + " Escape returns focus to the toggle",
      focusAfterEscape?.focusVisible === true && focusAfterEscape.insideToggle === true && focusAfterEscape.ariaLabel === COPY.toggleLabel,
      JSON.stringify(focusAfterEscape),
    );
    record(
      tag + " caption stays under pill; column + below content stable after collapse",
      closed.cardToNote >= 8 && closed.cardToNote <= 16 &&
        Math.abs(closed.colH - initialColH) <= 1 && Math.abs(closed.belowDocTop - initialBelowTop) <= 1,
      JSON.stringify({ cardToNote: Number(closed.cardToNote.toFixed(1)), colBefore: Number(initialColH.toFixed(1)), colAfter: Number(closed.colH.toFixed(1)), belowBefore: Number(initialBelowTop.toFixed(1)), belowAfter: Number(closed.belowDocTop.toFixed(1)) }),
    );
    await section.screenshot({ path: path.join(outDir, "collapsed-" + theme + ".png") });

    // Enter reopens to the full width and restores the default reading.
    await page.keyboard.press("Enter");
    await page.waitForTimeout(800);
    const reopened = await page.evaluate(probeState, SECTION);
    record(
      tag + " Enter reopens to full width with default total",
      reopened.expanded === "true" && reopened.clipInert === false && reopened.clipAriaHidden === "false" &&
        Math.abs(reopened.panelW - reopened.meterW) <= 1 && reopened.clipH > 200 &&
        reopened.detailOpacity > 0.99 && reopened.compactOpacity < 0.01 && reopened.percentOpacity > 0.99 &&
        reopened.detailName === COPY.title && reopened.detailSub === COPY.total && reopened.percent === "78%" && reopened.running === 0,
      JSON.stringify({ expanded: reopened.expanded, panelW: Number(reopened.panelW.toFixed(1)), meterW: Number(reopened.meterW.toFixed(1)), clipH: Number(reopened.clipH.toFixed(1)), running: reopened.running }),
    );
    record(
      tag + " caption + column + below content stable after reopen",
      Math.abs(reopened.cardToNote - initialCardToNote) <= 1 &&
        Math.abs(reopened.colH - initialColH) <= 1 && Math.abs(reopened.belowDocTop - initialBelowTop) <= 1,
      JSON.stringify({ cardToNote: Number(reopened.cardToNote.toFixed(1)), colBefore: Number(initialColH.toFixed(1)), colAfter: Number(reopened.colH.toFixed(1)), belowBefore: Number(initialBelowTop.toFixed(1)), belowAfter: Number(reopened.belowDocTop.toFixed(1)) }),
    );

    await section.screenshot({ path: path.join(outDir, "reopened-" + theme + ".png") });
    await context.close();
  }

  // 3. Reduced motion: instant collapse/expand, zero running transitions.
  const reducedCases = [
    { theme: "light", width: 1280 },
    { theme: "dark", width: 1280 },
    { theme: "light", width: 375 },
  ];
  for (const cfg of reducedCases) {
    const tag = "reduced/" + cfg.theme + "/" + cfg.width;
    const { context, page } = await newPage({ ...cfg, reducedMotion: "reduce", label: tag });
    await page.goto(baseUrl + PATH, { waitUntil: "networkidle" });
    const section = page.locator(SECTION);
    const toggle = section.locator(".context-meter__toggle");
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(180);
    const before = await page.evaluate(probeState, SECTION);
    record(tag + " row transition disabled + no running animations at rest", before.transitions.row <= 0.05 && before.running === 0, JSON.stringify({ row: before.transitions.row, running: before.running }));
    await toggle.click();
    const closedImmediate = await page.evaluate(probeState, SECTION);
    record(
      tag + " collapse schedules no long animation under reduced motion",
      closedImmediate.expanded === "false" && closedImmediate.longRunning === 0,
      JSON.stringify({ expanded: closedImmediate.expanded, long: closedImmediate.longRunning }),
    );
    // Motion commits its zero-duration transition on the next animation frame.
    // Headless paint scheduling can delay that frame, so allow a short settle
    // window; longRunning is checked immediately to prove no perceptible motion.
    await page.waitForTimeout(280);
    const closedNow = await page.evaluate(probeState, SECTION);
    record(
      tag + " collapse is immediate under reduced motion",
      closedNow.expanded === "false" && closedNow.clipInert === true && closedNow.clipH <= 0.5 &&
        closedNow.detailOpacity < 0.01 && closedNow.compactOpacity > 0.99 && closedNow.percentOpacity < 0.01 &&
        Math.abs(closedNow.panelW - 168) <= 1 && closedNow.longRunning === 0 && closedNow.running === 0,
      JSON.stringify({ clipH: Number(closedNow.clipH.toFixed(2)), opacities: [closedNow.detailOpacity, closedNow.compactOpacity, closedNow.percentOpacity], panelW: Number(closedNow.panelW.toFixed(1)), running: closedNow.running, long: closedNow.longRunning }),
    );
    await toggle.click();
    const openedImmediate = await page.evaluate(probeState, SECTION);
    record(
      tag + " reopen schedules no long animation under reduced motion",
      openedImmediate.expanded === "true" && openedImmediate.longRunning === 0,
      JSON.stringify({ expanded: openedImmediate.expanded, long: openedImmediate.longRunning }),
    );
    await page.waitForTimeout(280);
    const openedNow = await page.evaluate(probeState, SECTION);
    record(
      tag + " reopen is immediate under reduced motion",
      openedNow.expanded === "true" && openedNow.clipInert === false && openedNow.clipH > 200 &&
        openedNow.detailOpacity > 0.99 && openedNow.compactOpacity < 0.01 && openedNow.percentOpacity > 0.99 &&
        Math.abs(openedNow.panelW - openedNow.meterW) <= 1 && openedNow.longRunning === 0 && openedNow.running === 0,
      JSON.stringify({ clipH: Number(openedNow.clipH.toFixed(1)), opacities: [openedNow.detailOpacity, openedNow.compactOpacity, openedNow.percentOpacity], panelW: Number(openedNow.panelW.toFixed(1)), running: openedNow.running, long: openedNow.longRunning }),
    );
    record(
      tag + " reduced caption + column + below content stable",
      Math.abs(openedNow.cardToNote - before.cardToNote) <= 1 && Math.abs(openedNow.colH - before.colH) <= 1 &&
        Math.abs(openedNow.belowDocTop - before.belowDocTop) <= 1,
      JSON.stringify({ cardToNote: [before.cardToNote.toFixed(1), openedNow.cardToNote.toFixed(1)], col: [before.colH.toFixed(1), openedNow.colH.toFixed(1)], below: [before.belowDocTop.toFixed(1), openedNow.belowDocTop.toFixed(1)] }),
    );
    await section.screenshot({ path: path.join(outDir, "reduced-" + cfg.theme + "-" + cfg.width + ".png") });
    await context.close();
  }

  // 3b. Live reduced-motion change settles a running collapse.
  {
    const tag = "live-reduced";
    const { context, page } = await newPage({ width: 1280, theme: "light", label: tag });
    await page.goto(baseUrl + PATH, { waitUntil: "networkidle" });
    const section = page.locator(SECTION);
    const toggle = section.locator(".context-meter__toggle");
    await section.scrollIntoViewIfNeeded();
    await settleReveal(page, SECTION);
    await page.waitForTimeout(200);
    const before = await page.evaluate(probeState, SECTION);
    await toggle.click();
    await page.waitForTimeout(35);
    const running = await page.evaluate(probeState, SECTION);
    record(tag + ": collapse animates before preference change", running.running > 0, "running=" + running.running);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForTimeout(420);
    const after = await page.evaluate(probeState, SECTION);
    record(
      tag + ": live reduced motion settles to collapsed final state",
      after.running === 0 && after.expanded === "false" && after.clipInert === true && after.clipH <= 0.5 &&
        after.compactOpacity > 0.99 && after.detailOpacity < 0.01 && after.transitions.row <= 0.05 &&
        after.cardToNote >= 8 && after.cardToNote <= 16 &&
        Math.abs(after.colH - before.colH) <= 1 && Math.abs(after.belowDocTop - before.belowDocTop) <= 1,
      JSON.stringify({ running: after.running, clipH: Number(after.clipH.toFixed(2)), opacities: [after.detailOpacity, after.compactOpacity], rowTransition: after.transitions.row }),
    );
    await context.close();
  }

  // 4. No-JS: SSR copy, open breakdown, controls, layout and raw HTML.
  for (const width of [320, 375, 1280]) {
    const tag = "no-js/" + width;
    const { context, page } = await newPage({ width, theme: "light", js: false, label: tag });
    await page.goto(baseUrl + PATH, { waitUntil: "load" });
    const section = page.locator(SECTION);
    await section.scrollIntoViewIfNeeded();
    const p = await page.evaluate(probeLayout, SECTION);
    record(tag + " section + component rendered without JS", Boolean(p && !p.missing), JSON.stringify(p && p.missing ? p : "ok"));
    if (p && !p.missing) {
      record(
        tag + " exact copy + open breakdown in SSR DOM",
        p.copy.eyebrow === COPY.eyebrow && p.copy.heading === COPY.heading && p.copy.body === COPY.body && p.copy.note === COPY.note &&
          p.copy.toggleLabel === COPY.toggleLabel && p.copy.detailName === COPY.title && p.copy.detailSub === COPY.total &&
          p.copy.percent === "78%" && p.rows.length === 4 && p.rows.every((r, i) => r.label === COPY.items[i].label && r.count === COPY.items[i].count) &&
          p.copy.remaining.join(" | ") === "Available | " + COPY.available && p.sem.toggleExpanded === "true" &&
          p.sem.toggleDescribedBy === "n8n-context-budget-note" && p.sem.groupDescribedBy === "n8n-context-budget-note" && p.sem.noteId === "n8n-context-budget-note",
        JSON.stringify(p.copy),
      );
      record(
        tag + " no-JS layout: no overflow, open panel fits stage, caption visible, rows unclipped",
        p.overflow <= 0 && p.sOverflow <= 1 && p.rects.meter.left >= p.rects.col.left - 0.5 && p.rects.meter.right <= p.rects.col.right + 0.5 &&
          p.rects.meter.right <= width + 0.5 && p.noteVisible && p.rects.panel.height > 250 && p.rects.panel.bottom <= p.rects.meter.bottom + 0.5 &&
          p.rects.note.top - p.rects.panel.bottom >= 8 && p.rects.note.top - p.rects.panel.bottom <= 16 && p.rects.note.bottom <= p.rects.col.bottom + 0.5 &&
          p.rows.every((r) => r.labelClip <= 1.5 && r.countClip <= 1.5 && r.rect.height >= 43.5) &&
          p.clips.detailName.sw <= 1.5 && p.clips.detailSub.sw <= 1.5,
        JSON.stringify({ overflow: p.overflow, panel: p.rects.panel, colH: p.rects.col.height, noteGap: Number((p.rects.note.top - p.rects.panel.bottom).toFixed(1)), meter: [p.rects.meter.left, p.rects.meter.right], noteVisible: p.noteVisible, detailName: p.clips.detailName, detailSub: p.clips.detailSub }),
      );
      const lower = p.sectionText.toLowerCase();
      record(
        tag + " honesty copy + no banned demo copy without JS",
        lower.includes("counts are synthetic") && lower.includes("synthetic token counts") && BANNED.every((b) => !lower.includes(b.toLowerCase())),
        "checked",
      );
      await section.screenshot({ path: path.join(outDir, "nojs-" + width + ".png") });
    }
    await context.close();
  }
  {
    const raw = (await (await fetch(baseUrl + PATH)).text()).replace(/<!--.*?-->/gs, "");
    const required = [
      'id="n8n-context-budget"',
      COPY.eyebrow,
      COPY.heading,
      COPY.body,
      COPY.title,
      COPY.note,
      COPY.toggleLabel,
      "Prompt rules",
      "Resume extract",
      "Job listing",
      "Scoring instructions",
      'aria-label="Prompt rules, 1,200 tokens"',
      'aria-label="Resume extract, 2,400 tokens"',
      'aria-label="Job listing, 3,100 tokens"',
      'aria-label="Scoring instructions, 1,100 tokens"',
      'aria-describedby="n8n-context-budget-note"',
      "1,200",
      "2,400",
      "3,100",
      "1,100",
      "7,800 / 10,000 tokens",
      "2,200 tokens",
      "Available",
      "78%",
    ];
    const missing = required.filter((s) => !raw.includes(s));
    record("SSR raw HTML contains section, copy, readings, row labels and descriptions", missing.length === 0, missing.length ? "missing: " + JSON.stringify(missing) : "all present");
  }

  await browser.close();
  browser = null;

  record("no console or page errors (excluding /_vercel/insights)", errors.length === 0, errors.join(" | "));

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