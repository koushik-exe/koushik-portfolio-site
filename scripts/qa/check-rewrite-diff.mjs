/**
 * QA: n8n case study "Keyword review" band (adapted React Bits RewriteDiff).
 * Checks SSR/no-JS copy, both themes at 320/375/768/1024/1280 layout and
 * reserved slot / caption stability, interaction and keyboard (roving
 * tabindex, arrows, Accept/Reject, undo, completion), focus-visible rings,
 * target sizes, AA contrast, reduced motion (including live change), honesty
 * copy and console errors. Screenshots go to the OS temp directory.
 *
 * Usage (PowerShell):
 *   $env:QA_BASE_URL="http://localhost:3123"; node scripts/qa/check-rewrite-diff.mjs
 */
import path from "node:path";
import { chromium } from "@playwright/test";

import { resolveBaseUrl, resolveOutDir } from "./lib/qa-paths.mjs";

const baseUrl = resolveBaseUrl();
const outDir = resolveOutDir("rewrite-diff");
const PATH = "/projects/n8n-ai-career-platform";
const SECTION = "#n8n-keyword-review";
const WIDTHS = [320, 375, 768, 1024, 1280];
const THEMES = ["light", "dark"];

const COPY = {
  eyebrow: "Illustration · concept keyword review",
  heading: "Reviewing extracted keywords",
  body: "The workflow uses prompt engineering and code-level filtering to make AI keyword extraction more consistent. This concept shows a reviewer accepting or rejecting a suggested keyword cleanup; it is not a screen from the workflow.",
  title: "Suggested keyword edit",
  original: "ms excel / advanced excel, sql",
  suggestion: "Microsoft Excel, SQL",
  note: "Synthetic keyword line, not resume data or captured model output. Illustration only.",
};
const BANNED = ["We can meet on Friday", "Thursday", "finalize the design"];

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

function maxDuration(list) {
  if (!Array.isArray(list) || list.length === 0) return null;
  return Math.max(...list.map((v) => Number(v) || 0));
}

function fmt(n, digits = 2) {
  return typeof n === "number" && Number.isFinite(n) ? n.toFixed(digits) : String(n);
}

/* ----------------------------- page probes ----------------------------- */

function probeLayout(SECTION) {
  const s = document.querySelector(SECTION);
  if (!s) return { missing: "section" };
  const rd = s.querySelector(".rewrite-diff");
  const slot = s.querySelector(".rewrite-diff-slot");
  if (!rd || !slot) return { missing: "component" };
  const col = rd.parentElement;
  const note = slot.nextElementSibling;
  const text = rd.querySelector(".rewrite-diff__text");
  const clip = rd.querySelector(".rewrite-diff__clip");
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
  const titleEl = rd.querySelector(".rewrite-diff__heading");
  const posEl = rd.querySelector(".rewrite-diff__position");
  const changes = Array.from(rd.querySelectorAll(".rewrite-diff__change"));
  const edits = changes.map((b) => {
    const rem = b.querySelector(".rewrite-diff__removed");
    const ins = b.querySelector(".rewrite-diff__inserted");
    return {
      id: Number(b.getAttribute("data-edit")),
      current: b.getAttribute("aria-current"),
      tabIndex: b.tabIndex,
      rect: rect(b),
      clip: clipInfo(b),
      removedText: rem ? rem.textContent : null,
      insertedText: ins ? ins.textContent : null,
      removed: rem ? { rect: rect(rem), clip: clipInfo(rem) } : null,
      inserted: ins ? { rect: rect(ins), clip: clipInfo(ins) } : null,
    };
  });
  const nodes = Array.from(text.childNodes);
  const collect = (which) =>
    nodes
      .map((n) => {
        if (n.nodeType === 3) return n.textContent || "";
        if (n.nodeType !== 1) return "";
        const el = n;
        if (el.matches && el.matches(".rewrite-diff__change")) {
          const part = el.querySelector(which === "orig" ? ".rewrite-diff__removed" : ".rewrite-diff__inserted");
          return part ? part.textContent : "";
        }
        if (el.matches && el.matches(".rewrite-diff__word")) return el.textContent || "";
        return el.textContent || "";
      })
      .join("");
  const taps = Array.from(rd.querySelectorAll(".rewrite-diff__tap")).map((el) => {
    const r = rect(el);
    return {
      cls: String(el.className).replace("rewrite-diff__tap ", ""),
      w: r.width,
      h: r.height,
      disabled: el.disabled,
      label: el.getAttribute("aria-label") || el.textContent.trim(),
    };
  });
  const noteStyle = note ? getComputedStyle(note) : null;
  const nr = rect(note);
  return {
    missing: null,
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    sOverflow: s.scrollWidth - s.clientWidth,
    slotOverflow: slot.scrollWidth - slot.clientWidth,
    rdOverflow: rd.scrollWidth - rd.clientWidth,
    rects: { section: rect(s), slot: rect(slot), rd: rect(rd), col: rect(col), note: nr, text: rect(text), clip: rect(clip) },
    copy: {
      eyebrow: eyebrowEl?.textContent?.trim() ?? "",
      heading: headingEl?.textContent?.trim() ?? "",
      body: bodyEl?.textContent?.trim() ?? "",
      title: titleEl?.textContent?.trim() ?? "",
      note: note?.textContent?.trim() ?? "",
      position: posEl?.textContent?.trim() ?? "",
      headingRole: titleEl?.getAttribute("role") ?? null,
      groupRole: rd.getAttribute("role"),
      groupLabel: rd.getAttribute("aria-label"),
      sectionLabelledBy: s.getAttribute("aria-labelledby"),
      headingId: headingEl?.id ?? null,
    },
    clips: {
      eyebrow: unclipped(eyebrowEl),
      heading: unclipped(headingEl),
      body: unclipped(bodyEl),
      title: unclipped(titleEl),
      note: unclipped(note),
      position: unclipped(posEl),
    },
    edits,
    originalRendered: collect("orig"),
    suggestionRendered: collect("sug"),
    taps,
    // Document-relative so QA scroll adjustments cannot fake a layout shift.
    noteTop: nr ? nr.top + window.scrollY : null,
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
    clipInert: clip ? clip.hasAttribute("inert") : null,
    clipAriaHidden: clip ? clip.getAttribute("aria-hidden") : null,
  };
}

function probeDone(SECTION) {
  const s = document.querySelector(SECTION);
  const rd = s.querySelector(".rewrite-diff");
  const slot = s.querySelector(".rewrite-diff-slot");
  const note = slot.nextElementSibling;
  const clip = rd.querySelector(".rewrite-diff__clip");
  const heading = rd.querySelector(".rewrite-diff__heading");
  const text = rd.querySelector(".rewrite-diff__text");
  const active = document.activeElement;
  const r = (el) => el.getBoundingClientRect();
  return {
    heading: heading.textContent.trim(),
    clipH: r(clip).height,
    clipInert: clip.hasAttribute("inert"),
    clipAriaHidden: clip.getAttribute("aria-hidden"),
    noteTop: r(note).top + window.scrollY,
    slotH: r(slot).height,
    rdH: r(rd).height,
    activeTag: active?.tagName ?? null,
    activeClass: String(active?.className ?? ""),
    activeText: active?.textContent?.trim() ?? "",
    activeInHeader: Boolean(active?.closest?.(".rewrite-diff__header")),
    activeInClip: Boolean(active?.closest?.(".rewrite-diff__clip")),
    headerUndo: Boolean(rd.querySelector(".rewrite-diff__header .rewrite-diff__undo")),
    finalText: text.textContent,
    sectionText: s.innerText || "",
  };
}

function probeState(SECTION) {
  const s = document.querySelector(SECTION);
  const rd = s.querySelector(".rewrite-diff");
  const slot = rd.parentElement;
  const note = slot?.nextElementSibling;
  const clip = rd.querySelector(".rewrite-diff__clip");
  const heading = rd.querySelector(".rewrite-diff__heading");
  const text = rd.querySelector(".rewrite-diff__text");
  const active = document.activeElement;
  const edits = Array.from(rd.querySelectorAll(".rewrite-diff__change")).map((b) => ({
    id: Number(b.getAttribute("data-edit")),
    current: b.getAttribute("aria-current"),
    tabIndex: b.tabIndex,
    removed: b.querySelector(".rewrite-diff__removed")?.textContent ?? null,
    inserted: b.querySelector(".rewrite-diff__inserted")?.textContent ?? null,
  }));
  const words = Array.from(rd.querySelectorAll(".rewrite-diff__word")).map((w) => w.textContent || "");
  const nodes = Array.from(text.childNodes);
  const collect = (which) =>
    nodes
      .map((n) => {
        if (n.nodeType === 3) return n.textContent || "";
        if (n.nodeType !== 1) return "";
        const el = n;
        if (el.matches && el.matches(".rewrite-diff__change")) {
          const part = el.querySelector(which === "orig" ? ".rewrite-diff__removed" : ".rewrite-diff__inserted");
          return part ? part.textContent : "";
        }
        return el.textContent || "";
      })
      .join("");
  const undo = rd.querySelector(".rewrite-diff__clip .rewrite-diff__undo");
  return {
    heading: heading.textContent.trim(),
    position: rd.querySelector(".rewrite-diff__position")?.textContent?.trim() ?? null,
    edits,
    words,
    activeTag: active?.tagName ?? null,
    activeClass: String(active?.className ?? ""),
    activeText: active?.textContent?.trim() ?? "",
    activeAriaLabel: active?.getAttribute("aria-label") ?? null,
    activeDataEdit: active?.getAttribute("data-edit") ?? null,
    activeInHeader: Boolean(active?.closest?.(".rewrite-diff__header")),
    activeInClip: Boolean(active?.closest?.(".rewrite-diff__clip")),
    undoDisabled: undo ? undo.disabled : null,
    headerUndo: Boolean(rd.querySelector(".rewrite-diff__header .rewrite-diff__undo")),
    pagerPresent: Boolean(rd.querySelector(".rewrite-diff__pager")),
    clipInert: clip.hasAttribute("inert"),
    clipAriaHidden: clip.getAttribute("aria-hidden"),
    clipHeight: clip.getBoundingClientRect().height,
    noteTop: note ? note.getBoundingClientRect().top + window.scrollY : null,
    textContent: text.textContent,
    originalRendered: collect("orig"),
    suggestionRendered: collect("sug"),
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
  const rd = s.querySelector(".rewrite-diff");
  const headingEl = s.querySelector("h2");
  const bodyEl = headingEl?.nextElementSibling;
  const changes = Array.from(rd.querySelectorAll(".rewrite-diff__change")).map((b) => ({
    id: Number(b.getAttribute("data-edit")),
    current: b.getAttribute("aria-current"),
    button: elRatio(b),
    removed: elRatio(b.querySelector(".rewrite-diff__removed")),
    inserted: elRatio(b.querySelector(".rewrite-diff__inserted")),
  }));
  const btn = (sel) => {
    const el = s.querySelector(sel);
    return el ? { ratio: elRatio(el), disabled: el.disabled } : null;
  };
  const reject = s.querySelector(".rewrite-diff__reject");
  const shadow = reject ? getComputedStyle(reject).boxShadow : "";
  const m = /(rgba?\([^)]+\)|color\([^)]+\)|oklab\([^)]+\)|oklch\([^)]+\))/.exec(shadow);
  let boundary = null;
  if (m) {
    const outerChain = chain(rd);
    boundary = Number(ratio(px([...outerChain, m[1]]), px(outerChain)).toFixed(2));
  }
  return {
    copy: {
      eyebrow: elRatio(s.querySelector("span.inline-flex")),
      heading: elRatio(headingEl),
      body: elRatio(bodyEl),
      note: elRatio(s.querySelector(".rewrite-diff-slot + p")),
    },
    component: {
      title: elRatio(rd.querySelector(".rewrite-diff__heading")),
      position: elRatio(rd.querySelector(".rewrite-diff__position")),
      nav: elRatio(rd.querySelector(".rewrite-diff__nav")),
    },
    changes,
    buttons: {
      accept: btn(".rewrite-diff__accept"),
      reject: btn(".rewrite-diff__reject"),
      undo: btn(".rewrite-diff__clip .rewrite-diff__undo"),
    },
    rejectBoundary: boundary,
    words: Array.from(rd.querySelectorAll(".rewrite-diff__word")).map((w) => ({ text: w.textContent, ratio: elRatio(w) })),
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
    dataEdit: el.getAttribute("data-edit"),
    focusVisible: el.matches(":focus-visible"),
    outlineStyle: cs.outlineStyle,
    outlineWidth: cs.outlineWidth,
    outlineOffset: cs.outlineOffset,
    outlineColor: cs.outlineColor,
    inset,
    ringContrast: Number(ratio(px(ring), px(backdrop)).toFixed(2)),
    insideClip: Boolean(el.closest?.(".rewrite-diff__clip")),
    insideHeader: Boolean(el.closest?.(".rewrite-diff__header")),
  };
}

function probeMotion(SECTION) {
  const s = document.querySelector(SECTION);
  const rd = s.querySelector(".rewrite-diff");
  const clip = rd.querySelector(".rewrite-diff__clip");
  const note = rd.parentElement?.nextElementSibling;
  const heading = rd.querySelector(".rewrite-diff__heading");
  const text = rd.querySelector(".rewrite-diff__text");
  const active = document.activeElement;
  const durations = (el) =>
    el
      ? getComputedStyle(el)
          .transitionDuration.split(",")
          .map((v) => parseFloat(v) || 0)
      : [];
  const tap = rd.querySelector(".rewrite-diff__tap");
  const change = rd.querySelector(".rewrite-diff__change");
  return {
    heading: heading.textContent.trim(),
    clipH: clip.getBoundingClientRect().height,
    clipInert: clip.hasAttribute("inert"),
    clipAriaHidden: clip.getAttribute("aria-hidden"),
    clipOpacity: getComputedStyle(clip).opacity,
    tapDurations: durations(tap),
    changeDurations: durations(change),
    running: rd.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length,
    longRunning: rd.getAnimations({ subtree: true }).filter((a) => a.playState === "running" && Number(a.effect?.getTiming?.().duration) > 50).length,
    words: Array.from(rd.querySelectorAll(".rewrite-diff__word")).map((w) => ({
      text: w.textContent || "",
      opacity: getComputedStyle(w).opacity,
      filter: getComputedStyle(w).filter,
    })),
    text: text.textContent,
    noteTop: note ? note.getBoundingClientRect().top + window.scrollY : null,
    activeClass: String(active?.className ?? ""),
    activeText: active?.textContent?.trim() ?? "",
    activeInHeader: Boolean(active?.closest?.(".rewrite-diff__header")),
    activeInClip: Boolean(active?.closest?.(".rewrite-diff__clip")),
    editCount: rd.querySelectorAll(".rewrite-diff__change").length,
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

  // 1. Layout, copy, targets, clipping, overflow, completion stability + screenshots.
  for (const theme of THEMES) {
    for (const width of WIDTHS) {
      const tag = "layout/" + theme + "/" + width;
      const { context, page } = await newPage({ width, theme, label: tag });
      await page.goto(baseUrl + PATH, { waitUntil: "networkidle" });
      const section = page.locator(SECTION);
      await section.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await settleReveal(page, SECTION);
      const p = await page.evaluate(probeLayout, SECTION);
      record(tag + " section + component present", Boolean(p && !p.missing), JSON.stringify(p && p.missing ? p : "ok"));
      if (p && !p.missing) {
        const copyOk =
          p.copy.eyebrow === COPY.eyebrow &&
          p.copy.heading === COPY.heading &&
          p.copy.body === COPY.body &&
          p.copy.title === COPY.title &&
          p.copy.note === COPY.note;
        record(tag + " exact eyebrow/heading/body/title/note copy", copyOk, JSON.stringify(p.copy));
        record(
          tag + " section/group semantics",
          p.copy.sectionLabelledBy === "n8n-keyword-review-heading" &&
            p.copy.headingId === "n8n-keyword-review-heading" &&
            p.copy.groupRole === "group" &&
            p.copy.groupLabel === COPY.title &&
            p.copy.headingRole === "status",
          JSON.stringify({ labelledBy: p.copy.sectionLabelledBy, groupRole: p.copy.groupRole, groupLabel: p.copy.groupLabel, headingRole: p.copy.headingRole }),
        );

        record(
          tag + " initial 2-3 edits + original/suggestion tokens",
          p.edits.length >= 2 &&
            p.edits.length <= 3 &&
            p.originalRendered === COPY.original &&
            p.suggestionRendered === COPY.suggestion,
          JSON.stringify({ count: p.edits.length, original: p.originalRendered, suggestion: p.suggestionRendered }),
        );

        const activeEdits = p.edits.filter((e) => e.current === "true");
        const tabZero = p.edits.filter((e) => e.tabIndex === 0);
        record(
          tag + " roving tabindex (only active edit is 0)",
          p.edits.length >= 2 &&
            tabZero.length === 1 &&
            activeEdits.length === 1 &&
            tabZero[0].id === activeEdits[0].id &&
            p.edits.every((e) => (e.id === activeEdits[0].id ? e.tabIndex === 0 : e.tabIndex === -1)) &&
            p.copy.position === "1 / " + p.edits.length,
          JSON.stringify({ tabs: p.edits.map((e) => e.id + ":" + e.tabIndex), current: p.edits.map((e) => e.current), position: p.copy.position }),
        );

        record(
          tag + " no horizontal overflow (page/section/slot/component)",
          p.overflow <= 0 && p.sOverflow <= 1 && p.slotOverflow <= 1 && p.rdOverflow <= 1,
          JSON.stringify({ page: p.overflow, section: p.sOverflow, slot: p.slotOverflow, rd: p.rdOverflow }),
        );

        const rr = p.rects.rd;
        const cr = p.rects.col;
        const sr = p.rects.section;
        record(
          tag + " component fits column + viewport",
          rr.width > 0 &&
            rr.left >= cr.left - 0.5 &&
            rr.right <= cr.right + 0.5 &&
            rr.left >= sr.left - 0.5 &&
            rr.right <= sr.right + 0.5 &&
            rr.left >= -0.5 &&
            rr.right <= width + 0.5 &&
            rr.width <= cr.width + 0.5,
          JSON.stringify({ rd: [rr.left, rr.right, rr.width], col: [cr.left, cr.right, cr.width] }),
        );

        const sl = p.rects.slot;
        record(
          tag + " slot reserves open height (component inside slot)",
          sl.height >= rr.height - 0.5 && rr.top >= sl.top - 0.5 && rr.bottom <= sl.bottom + 0.5,
          JSON.stringify({ slotH: sl.height, rdH: rr.height, slack: Number((sl.height - rr.height).toFixed(2)) }),
        );

        record(
          tag + " caption visible with exact note",
          p.noteVisible && p.copy.note === COPY.note && p.rects.note.left >= -0.5 && p.rects.note.right <= width + 0.5,
          JSON.stringify({ visible: p.noteVisible, note: p.rects.note && [p.rects.note.left, p.rects.note.right, p.rects.note.height] }),
        );

        const clipKeys = ["eyebrow", "heading", "body", "title", "note", "position"];
        const copyClipOk = clipKeys.every((k) => {
          const c = p.clips[k];
          return c && c.sw <= 1.5 && c.sh <= 2 && c.left >= -0.5 && c.right <= width + 0.5;
        });
        record(
          tag + " copy text not clipped",
          copyClipOk,
          clipKeys.map((k) => k + ":" + (p.clips[k] ? p.clips[k].sw.toFixed(1) + "/" + p.clips[k].sh.toFixed(1) : "null")).join(", "),
        );

        const tr = p.rects.text;
        const editClipOk = p.edits.every((e) => {
          if (!e.clip || e.clip.sw - e.clip.cw > 1.5 || e.clip.sh - e.clip.ch > 2) return false;
          if (!e.removed || !e.inserted) return false;
          const insideText = (r) => r.left >= tr.left - 1 && r.right <= tr.right + 1 && r.top >= tr.top - 2 && r.bottom <= tr.bottom + 2;
          const insideButton = (r) => r.left >= e.rect.left - 1 && r.right <= e.rect.right + 2;
          const partOk = (part) =>
            part.clip.sw - part.clip.cw <= 1.5 &&
            part.clip.sh - part.clip.ch <= 2 &&
            insideText(part.rect) &&
            insideButton(part.rect);
          return insideText(e.rect) && insideButton(e.rect) && partOk(e.removed) && partOk(e.inserted);
        });
        record(
          tag + " edit tokens not clipped / contained in text panel",
          editClipOk,
          JSON.stringify(
            p.edits.map((e) => ({
              id: e.id,
              w: Number(e.rect.width.toFixed(1)),
              h: Number(e.rect.height.toFixed(1)),
              clip: e.clip ? [e.clip.sw - e.clip.cw, e.clip.sh - e.clip.ch] : null,
              rem: e.removed && e.removed.rect ? [Math.round(e.removed.rect.left), Math.round(e.removed.rect.right)] : null,
              ins: e.inserted && e.inserted.rect ? [Math.round(e.inserted.rect.left), Math.round(e.inserted.rect.right)] : null,
            })),
          ),
        );

        const tapSizesOk = p.taps.length >= 5 && p.taps.every((t) => t.w >= 43.5 && t.h >= 43.5);
        record(
          tag + " .rewrite-diff__tap targets >= 44px",
          tapSizesOk,
          p.taps.map((t) => t.label + ":" + t.w.toFixed(1) + "x" + t.h.toFixed(1)).join(", "),
        );

        const inlineOk = p.edits.every((e) => e.rect.height >= 23.5);
        record(
          tag + " inline edit buttons >= 24px height",
          inlineOk,
          p.edits.map((e) => e.id + ":" + e.rect.width.toFixed(1) + "x" + e.rect.height.toFixed(1)).join(", "),
        );

        const lower = p.sectionText.toLowerCase();
        const bannedFound = BANNED.filter((b) => lower.includes(b.toLowerCase()));
        record(tag + " honesty copy present", p.copy.eyebrow === COPY.eyebrow && lower.includes("not a screen from the workflow") && lower.includes("synthetic keyword line") && lower.includes("illustration only"), "illustration labels present");
        record(tag + " no banned demo copy in section", bannedFound.length === 0, bannedFound.join(", "));

        await section.screenshot({ path: path.join(outDir, `layout-${theme}-${width}.png`) });

        // Complete all edits with Accept and verify reserved slot / caption stability.
        const noteTopBefore = p.noteTop;
        for (let i = 0; i < p.edits.length; i += 1) {
          await section.locator(".rewrite-diff__accept").click();
          await page.waitForTimeout(i === p.edits.length - 1 ? 50 : 300);
        }
        await page.waitForTimeout(800);
        const d = await page.evaluate(probeDone, SECTION);
        record(tag + " Accept-all completes to Edits reviewed + final suggestion text", d.heading === "Edits reviewed" && d.finalText === COPY.suggestion, JSON.stringify({ heading: d.heading, text: d.finalText }));
        record(tag + " completion collapses actions (inert + aria-hidden + height 0)", d.clipInert === true && d.clipAriaHidden === "true" && d.clipH <= 0.5, JSON.stringify({ inert: d.clipInert, ariaHidden: d.clipAriaHidden, clipH: d.clipH }));
        record(tag + " completion shows header Undo and focuses it", d.headerUndo === true && d.activeInHeader === true && d.activeClass.includes("rewrite-diff__undo") && d.activeText === "Undo" && d.activeInClip === false, JSON.stringify({ headerUndo: d.headerUndo, active: d.activeClass, activeText: d.activeText }));
        record(tag + " caption stable after completion (no layout shift)", Math.abs(d.noteTop - noteTopBefore) <= 1, JSON.stringify({ before: Number(noteTopBefore.toFixed(2)), after: Number(d.noteTop.toFixed(2)), shift: Number((d.noteTop - noteTopBefore).toFixed(2)) }));
        record(tag + " reserved slot height stable after collapse", Math.abs(d.slotH - p.rects.slot.height) <= 1 && d.rdH < p.rects.rd.height, JSON.stringify({ slotBefore: Number(p.rects.slot.height.toFixed(2)), slotAfter: Number(d.slotH.toFixed(2)), rdBefore: Number(p.rects.rd.height.toFixed(2)), rdAfter: Number(d.rdH.toFixed(2)) }));
        if (width === 375 || width === 1280) {
          await section.screenshot({ path: path.join(outDir, `complete-${theme}-${width}.png`) });
        }
      }
      await context.close();
    }
  }

  // 2. Interaction, keyboard, roving tabindex, focus rings and contrast (both themes at 1280).
  for (const theme of THEMES) {
    const tag = "interact/" + theme;
    const { context, page } = await newPage({ width: 1280, theme, label: tag });
    await page.goto(baseUrl + PATH, { waitUntil: "networkidle" });
    const section = page.locator(SECTION);
    const rd = section.locator(".rewrite-diff");
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await settleReveal(page, SECTION);

    const init = await page.evaluate(probeState, SECTION);
    const initialNoteTop = init.noteTop;
    const count = init.edits.length;
    record(tag + " initial count 2-3 from compare", count >= 2 && count <= 3, "count=" + count);
    record(tag + " initial title + 1 / count", init.heading === COPY.title && init.position === "1 / " + count, JSON.stringify({ heading: init.heading, position: init.position }));

    // Tab order from pager prev: next nav -> active edit -> Reject -> Accept (disabled Undo skipped).
    await rd.locator(".rewrite-diff__nav").first().focus();
    const tabLog = [];
    for (let i = 0; i < 4; i += 1) {
      await page.keyboard.press("Tab");
      const f = await page.evaluate(probeFocus);
      tabLog.push(f?.dataEdit !== null && f?.dataEdit !== undefined ? "edit#" + f.dataEdit : (f?.ariaLabel || f?.text || f?.cls || "?"));
    }
    const tabOk =
      tabLog[0] === "Next edit" &&
      tabLog[1] === "edit#0" &&
      tabLog[2].includes("Reject") &&
      tabLog[3].includes("Accept");
    record(tag + " Tab order: prev nav, next nav, active edit, Reject, Accept", tabOk, tabLog.join(" -> "));

    // Accept focus ring (currently focused by Tab) + arrow guard.
    const acceptRing = await page.evaluate(probeFocus);
    record(
      tag + " Accept focus ring 2px solid inset + contrast >= 3",
      acceptRing?.focusVisible === true &&
        acceptRing.outlineStyle === "solid" &&
        acceptRing.outlineWidth === "2px" &&
        acceptRing.inset === true &&
        acceptRing.ringContrast >= 3,
      JSON.stringify(acceptRing),
    );
    const beforeAcceptArrows = await page.evaluate(probeState, SECTION);
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowLeft");
    const afterAcceptArrows = await page.evaluate(probeState, SECTION);
    record(
      tag + " arrows on Accept do not move active edit or focus",
      afterAcceptArrows.activeClass.includes("rewrite-diff__accept") &&
        afterAcceptArrows.activeText === "Accept" &&
        JSON.stringify(afterAcceptArrows.edits.map((e) => [e.id, e.current, e.tabIndex])) ===
          JSON.stringify(beforeAcceptArrows.edits.map((e) => [e.id, e.current, e.tabIndex])),
      JSON.stringify({ active: afterAcceptArrows.activeText, edits: afterAcceptArrows.edits.map((e) => e.id + ":" + e.current) }),
    );

    // Reject focus ring + arrow guard.
    await page.keyboard.press("Shift+Tab");
    const rejectRing = await page.evaluate(probeFocus);
    record(
      tag + " Reject focus ring 2px solid inset + contrast >= 3",
      rejectRing?.focusVisible === true &&
        rejectRing.text === "Reject" &&
        rejectRing.outlineStyle === "solid" &&
        rejectRing.outlineWidth === "2px" &&
        rejectRing.inset === true &&
        rejectRing.ringContrast >= 3,
      JSON.stringify(rejectRing),
    );
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowRight");
    const afterRejectArrows = await page.evaluate(probeState, SECTION);
    record(
      tag + " arrows on Reject do not move active edit or focus",
      afterRejectArrows.activeText === "Reject" &&
        afterRejectArrows.activeClass.includes("rewrite-diff__reject") &&
        JSON.stringify(afterRejectArrows.edits.map((e) => [e.id, e.current, e.tabIndex])) ===
          JSON.stringify(beforeAcceptArrows.edits.map((e) => [e.id, e.current, e.tabIndex])),
      JSON.stringify({ active: afterRejectArrows.activeText, edits: afterRejectArrows.edits.map((e) => e.id + ":" + e.current) }),
    );

    // Edit focus ring (Shift+Tab lands on active edit because disabled Undo is skipped).
    await page.keyboard.press("Shift+Tab");
    const editRing = await page.evaluate(probeFocus);
    record(
      tag + " edit button focus ring 2px solid offset 2px + contrast >= 3",
      editRing?.focusVisible === true &&
        editRing.cls.includes("rewrite-diff__change") &&
        editRing.outlineStyle === "solid" &&
        editRing.outlineWidth === "2px" &&
        !editRing.inset &&
        editRing.ringContrast >= 3,
      JSON.stringify(editRing),
    );

    // Nav focus ring via Shift+Tab from active edit.
    await page.keyboard.press("Shift+Tab");
    const navRing = await page.evaluate(probeFocus);
    record(
      tag + " nav focus ring 2px solid offset 2px + contrast >= 3",
      navRing?.focusVisible === true &&
        navRing.cls.includes("rewrite-diff__nav") &&
        navRing.ariaLabel === "Next edit" &&
        navRing.outlineStyle === "solid" &&
        navRing.outlineWidth === "2px" &&
        !navRing.inset &&
        navRing.ringContrast >= 3,
      JSON.stringify(navRing),
    );

    // ArrowLeft/Right move active edit AND focus among edit buttons, with wrap.
    await rd.locator('.rewrite-diff__change[data-edit="0"]').click();
    await page.keyboard.press("ArrowRight");
    const arrowR = await page.evaluate(probeState, SECTION);
    record(
      tag + " ArrowRight moves active edit + focus to next edit",
      arrowR.activeClass.includes("rewrite-diff__change") &&
        arrowR.activeDataEdit === "1" &&
        arrowR.edits.filter((e) => e.current === "true").map((e) => e.id).join(",") === "1" &&
        arrowR.edits.every((e) => e.tabIndex === (e.id === 1 ? 0 : -1)) &&
        arrowR.position === "2 / " + count,
      JSON.stringify({ active: arrowR.activeDataEdit, edits: arrowR.edits.map((e) => e.id + ":" + e.current + ":" + e.tabIndex), pos: arrowR.position }),
    );
    await page.keyboard.press("ArrowLeft");
    const arrowL = await page.evaluate(probeState, SECTION);
    record(
      tag + " ArrowLeft moves active edit + focus back",
      arrowL.activeClass.includes("rewrite-diff__change") &&
        arrowL.activeDataEdit === "0" &&
        arrowL.edits.filter((e) => e.current === "true").map((e) => e.id).join(",") === "0" &&
        arrowL.edits.every((e) => e.tabIndex === (e.id === 0 ? 0 : -1)) &&
        arrowL.position === "1 / " + count,
      JSON.stringify({ active: arrowL.activeDataEdit, edits: arrowL.edits.map((e) => e.id + ":" + e.current + ":" + e.tabIndex), pos: arrowL.position }),
    );
    await page.keyboard.press("ArrowLeft");
    const wrapL = await page.evaluate(probeState, SECTION);
    await page.keyboard.press("ArrowRight");
    const wrapR = await page.evaluate(probeState, SECTION);
    record(
      tag + " arrows wrap across pending edits",
      wrapL.activeDataEdit === String(count - 1) && wrapR.activeDataEdit === "0",
      JSON.stringify({ afterWrapLeft: wrapL.activeDataEdit, afterWrapRight: wrapR.activeDataEdit }),
    );

    // Click another edit selects it.
    const lastId = count - 1;
    await rd.locator(`.rewrite-diff__change[data-edit="${lastId}"]`).click();
    const clicked = await page.evaluate(probeState, SECTION);
    record(
      tag + " click another edit selects it + roving tabindex",
      clicked.edits.filter((e) => e.current === "true").map((e) => e.id).join(",") === String(lastId) &&
        clicked.edits.every((e) => e.tabIndex === (e.id === lastId ? 0 : -1)) &&
        clicked.position === lastId + 1 + " / " + count,
      JSON.stringify({ edits: clicked.edits.map((e) => e.id + ":" + e.current + ":" + e.tabIndex), pos: clicked.position }),
    );
    await rd.locator('.rewrite-diff__change[data-edit="0"]').click();
    await page.waitForTimeout(250);

    // Contrast (initial: all edits pending; one active, others inactive pending).
    const colors = await page.evaluate(probeColors, SECTION);
    for (const key of ["eyebrow", "heading", "body", "note"]) {
      record(tag + " contrast copy " + key + " >= 4.5", colors.copy[key] !== null && colors.copy[key] >= 4.5, fmt(colors.copy[key]));
    }
    for (const key of ["title", "position", "nav"]) {
      record(tag + " contrast component " + key + " >= 4.5", colors.component[key] !== null && colors.component[key] >= 4.5, fmt(colors.component[key]));
    }
    const activeChange = colors.changes.find((c) => c.current === "true");
    const inactiveChanges = colors.changes.filter((c) => c.current !== "true");
    record(tag + " contrast removed token active >= 4.5", activeChange && activeChange.removed >= 4.5, fmt(activeChange?.removed));
    record(tag + " contrast inserted token active >= 4.5", activeChange && activeChange.inserted >= 4.5, fmt(activeChange?.inserted));
    record(
      tag + " contrast removed tokens inactive >= 4.5",
      inactiveChanges.length > 0 && inactiveChanges.every((c) => c.removed !== null && c.removed >= 4.5),
      inactiveChanges.map((c) => c.id + ":" + fmt(c.removed)).join(", "),
    );
    record(
      tag + " contrast inserted tokens inactive >= 4.5",
      inactiveChanges.length > 0 && inactiveChanges.every((c) => c.inserted !== null && c.inserted >= 4.5),
      inactiveChanges.map((c) => c.id + ":" + fmt(c.inserted)).join(", "),
    );
    record(
      tag + " contrast edit button text >= 4.5",
      colors.changes.every((c) => c.button !== null && c.button >= 4.5),
      colors.changes.map((c) => c.id + ":" + fmt(c.button)).join(", "),
    );
    for (const key of ["accept", "reject", "undo"]) {
      const pair = colors.buttons[key];
      record(tag + " contrast button " + key + " >= 4.5", pair && pair.ratio !== null && pair.ratio >= 4.5, fmt(pair?.ratio) + (pair?.disabled ? " (disabled)" : ""));
    }
    record(tag + " Reject boundary >= 3:1", colors.rejectBoundary !== null && colors.rejectBoundary >= 3, fmt(colors.rejectBoundary));

    // Keyboard Accept on edit 0: suggestion applied, active advances, focus stays on Accept.
    await rd.locator(".rewrite-diff__accept").focus();
    await page.keyboard.press("Enter");
    await page.waitForTimeout(550);
    const accepted = await page.evaluate(probeState, SECTION);
    record(
      tag + " Accept picks suggestion ('Microsoft Excel') and advances active edit",
      accepted.edits.length === count - 1 &&
        accepted.edits.every((e) => e.id !== 0) &&
        accepted.words.some((w) => w.trim() === "Microsoft Excel") &&
        accepted.edits.filter((e) => e.current === "true").map((e) => e.id).join(",") === "1" &&
        accepted.heading === COPY.title &&
        accepted.undoDisabled === false,
      JSON.stringify({ edits: accepted.edits.map((e) => e.id + ":" + e.current), words: accepted.words, heading: accepted.heading, undoDisabled: accepted.undoDisabled }),
    );
    record(
      tag + " intermediate Accept keeps focus on Accept",
      accepted.activeClass.includes("rewrite-diff__accept") && accepted.activeText === "Accept",
      JSON.stringify({ active: accepted.activeClass, text: accepted.activeText }),
    );
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowRight");
    const afterMidAcceptArrows = await page.evaluate(probeState, SECTION);
    record(
      tag + " arrows on Accept mid-review do not move focus/edit",
      afterMidAcceptArrows.activeClass.includes("rewrite-diff__accept") &&
        afterMidAcceptArrows.edits.filter((e) => e.current === "true").map((e) => e.id).join(",") === "1",
      JSON.stringify({ active: afterMidAcceptArrows.activeClass, activeEdit: afterMidAcceptArrows.edits.filter((e) => e.current === "true").map((e) => e.id) }),
    );

    // Enabled Undo: focus ring + arrow guard.
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Shift+Tab");
    const undoFocus = await page.evaluate(probeFocus);
    record(
      tag + " enabled Undo focus ring 2px solid offset 2px + contrast >= 3",
      undoFocus?.focusVisible === true &&
        undoFocus.cls.includes("rewrite-diff__undo") &&
        undoFocus.insideClip === true &&
        undoFocus.outlineStyle === "solid" &&
        undoFocus.outlineWidth === "2px" &&
        !undoFocus.inset &&
        undoFocus.ringContrast >= 3,
      JSON.stringify(undoFocus),
    );
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowRight");
    const afterUndoArrows = await page.evaluate(probeState, SECTION);
    record(
      tag + " arrows on Undo do not move focus into edits",
      afterUndoArrows.activeClass.includes("rewrite-diff__undo") &&
        afterUndoArrows.activeInClip === true &&
        afterUndoArrows.edits.filter((e) => e.current === "true").map((e) => e.id).join(",") === "1",
      JSON.stringify({ active: afterUndoArrows.activeClass, activeEdit: afterUndoArrows.edits.filter((e) => e.current === "true").map((e) => e.id) }),
    );

    // Mid-review Undo with history remaining (only possible when count >= 3).
    if (count >= 3) {
      await rd.locator(".rewrite-diff__accept").click();
      await page.waitForTimeout(550);
      await rd.locator(".rewrite-diff__clip .rewrite-diff__undo").focus();
      await page.keyboard.press("Enter");
      await page.waitForTimeout(550);
      const midUndo = await page.evaluate(probeState, SECTION);
      const midFocus = await page.evaluate(probeFocus);
      record(
        tag + " mid-review Undo keeps prior decisions + focus stays on Undo",
        midUndo.activeClass.includes("rewrite-diff__undo") &&
          midUndo.activeInClip === true &&
          midUndo.edits.length === count - 1 &&
          midUndo.edits.every((e) => e.id !== 0) &&
          midUndo.undoDisabled === false,
        JSON.stringify({ active: midUndo.activeClass, edits: midUndo.edits.map((e) => e.id), undoDisabled: midUndo.undoDisabled, fv: midFocus?.focusVisible }),
      );
      // ensure focus ring-visible state via keyboard before next Undo
      await page.keyboard.press("Tab");
      await page.keyboard.press("Shift+Tab");
    } else {
      record(tag + " count=2: in-action Undo always empties history (header Undo retention tested below)", true, "count=" + count);
    }

    // Undo to empty history: disables Undo, restores pending, focus goes to Accept.
    await page.keyboard.press("Enter");
    await page.waitForTimeout(550);
    const emptied = await page.evaluate(probeState, SECTION);
    const emptyFocus = await page.evaluate(probeFocus);
    record(
      tag + " undo to empty disables in-actions Undo + restores all pending edits",
      emptied.undoDisabled === true &&
        emptied.edits.length === count &&
        emptied.edits.map((e) => e.id).join(",") === Array.from({ length: count }, (_, i) => i).join(",") &&
        emptied.edits.filter((e) => e.current === "true").map((e) => e.id).join(",") === "0" &&
        emptied.originalRendered === COPY.original &&
        emptied.heading === COPY.title,
      JSON.stringify({ undoDisabled: emptied.undoDisabled, edits: emptied.edits.map((e) => e.id + ":" + e.current), original: emptied.originalRendered }),
    );
    record(
      tag + " undo to empty moves focus to Accept (not disabled Undo)",
      emptyFocus?.focusVisible === true &&
        emptyFocus.cls.includes("rewrite-diff__accept") &&
        emptyFocus.text === "Accept" &&
        emptyFocus.insideClip === true,
      JSON.stringify(emptyFocus),
    );

    // Reject path: reject last edit keeps original text, then accept edit 0 completes mixed.
    await rd.locator(`.rewrite-diff__change[data-edit="${lastId}"]`).click();
    await rd.locator(".rewrite-diff__reject").click();
    await page.waitForTimeout(550);
    const rejected = await page.evaluate(probeState, SECTION);
    record(
      tag + " Reject keeps original text ('sql') and advances active edit",
      rejected.edits.length === count - 1 &&
        rejected.edits.every((e) => e.id !== lastId) &&
        rejected.words.includes("sql") &&
        !rejected.words.includes("SQL") &&
        rejected.originalRendered === COPY.original &&
        rejected.edits.filter((e) => e.current === "true").map((e) => e.id).join(",") === "0" &&
        rejected.undoDisabled === false,
      JSON.stringify({ edits: rejected.edits.map((e) => e.id + ":" + e.current), words: rejected.words, originalRendered: rejected.originalRendered }),
    );

    await rd.locator(".rewrite-diff__accept").click();
    await page.waitForTimeout(850);
    const done = await page.evaluate(probeState, SECTION);
    const doneFocus = await page.evaluate(probeFocus);
    const doneColors = await page.evaluate(probeColors, SECTION);
    const expectedMixed = "Microsoft Excel, sql";
    record(
      tag + " completion shows Edits reviewed + header Undo (mixed accept/reject text)",
      done.heading === "Edits reviewed" &&
        done.headerUndo === true &&
        done.pagerPresent === false &&
        done.edits.length === 0 &&
        done.textContent === expectedMixed,
      JSON.stringify({ heading: done.heading, headerUndo: done.headerUndo, pager: done.pagerPresent, text: done.textContent }),
    );
    record(
      tag + " completion collapses actions (aria-hidden + inert + height 0)",
      done.clipInert === true && done.clipAriaHidden === "true" && done.clipHeight <= 0.5,
      JSON.stringify({ inert: done.clipInert, ariaHidden: done.clipAriaHidden, height: done.clipHeight }),
    );
    record(
      tag + " completion moves focus to header Undo",
      done.activeInHeader === true &&
        done.activeInClip === false &&
        done.activeClass.includes("rewrite-diff__undo") &&
        done.activeText === "Undo",
      JSON.stringify({ cls: done.activeClass, text: done.activeText, inHeader: done.activeInHeader, inClip: done.activeInClip, fv: doneFocus?.focusVisible }),
    );
    record(
      tag + " decided text contrast >= 4.5",
      doneColors.words.length > 0 && doneColors.words.every((w) => w.ratio !== null && w.ratio >= 4.5),
      doneColors.words.map((w) => w.text + ":" + fmt(w.ratio)).join(", "),
    );
    record(
      tag + " caption stable after mixed completion",
      Math.abs(done.noteTop - initialNoteTop) <= 1,
      JSON.stringify({ before: Number(initialNoteTop.toFixed(2)), after: Number(done.noteTop.toFixed(2)) }),
    );
    const doneLower = (await section.innerText()).toLowerCase();
    record(tag + " no banned demo copy after completion", BANNED.every((b) => !doneLower.includes(b.toLowerCase())), "checked");
    await section.screenshot({ path: path.join(outDir, `interaction-${theme}-complete.png`) });

    // Header Undo restores pending state, keeps prior rejection, focuses Accept.
    await page.keyboard.press("Enter");
    await page.waitForTimeout(850);
    const restored = await page.evaluate(probeState, SECTION);
    const restoredFocus = await page.evaluate(probeFocus);
    record(
      tag + " header Undo restores pending state + keeps prior decision",
      restored.heading === COPY.title &&
        restored.pagerPresent === true &&
        restored.clipInert === false &&
        restored.clipHeight > 20 &&
        restored.edits.length === 1 &&
        restored.edits[0].id === 0 &&
        restored.edits[0].current === "true" &&
        restored.words.includes("sql") &&
        restored.undoDisabled === false,
      JSON.stringify({ heading: restored.heading, pager: restored.pagerPresent, inert: restored.clipInert, clipH: restored.clipHeight, edits: restored.edits.map((e) => e.id + ":" + e.current), words: restored.words }),
    );
    record(
      tag + " header Undo returns focus to Accept",
      restoredFocus?.focusVisible === true &&
        restoredFocus.cls.includes("rewrite-diff__accept") &&
        restoredFocus.text === "Accept" &&
        restoredFocus.insideClip === true,
      JSON.stringify(restoredFocus),
    );
    record(
      tag + " caption stable after header Undo",
      Math.abs(restored.noteTop - initialNoteTop) <= 1,
      JSON.stringify({ before: Number(initialNoteTop.toFixed(2)), after: Number(restored.noteTop.toFixed(2)) }),
    );

    await context.close();
  }

  // 3. Reduced motion: instant decisions, final state readable, transitions disabled.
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
    const rd = section.locator(".rewrite-diff");
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    const before = await page.evaluate(probeMotion, SECTION);
    const count = before.editCount;
    const tapMax = maxDuration(before.tapDurations);
    const changeMax = maxDuration(before.changeDurations);
    record(tag + " button transitions disabled under reduced motion", tapMax !== null && tapMax <= 0.05 && changeMax !== null && changeMax <= 0.05, JSON.stringify({ tap: before.tapDurations, change: before.changeDurations }));
    record(tag + " no running animations at rest", before.running === 0, String(before.running));

    await rd.locator(".rewrite-diff__accept").click();
    const immediate = await page.evaluate(probeMotion, SECTION);
    const acceptedWord = immediate.words.find((w) => w.text.trim() === "Microsoft Excel");
    record(
      tag + " Accept decision instant + readable in final state",
      immediate.heading === COPY.title &&
        immediate.editCount === count - 1 &&
        Boolean(acceptedWord) &&
        Number(acceptedWord.opacity) === 1 &&
        (acceptedWord.filter === "blur(0px)" || acceptedWord.filter === "none"),
      JSON.stringify({ heading: immediate.heading, edits: immediate.editCount, word: acceptedWord }),
    );
    await page.waitForTimeout(45);
    const settled = await page.evaluate(probeMotion, SECTION);
    record(tag + " no long animation after reduced decision", settled.longRunning === 0, "long=" + settled.longRunning + " running=" + settled.running);
    await page.waitForTimeout(180);
    const settledLater = await page.evaluate(probeMotion, SECTION);
    record(tag + " reduced decision animations settle immediately", settledLater.running === 0, "running=" + settledLater.running);

    await rd.locator(".rewrite-diff__accept").click();
    await page.waitForTimeout(45);
    const complete = await page.evaluate(probeMotion, SECTION);
    record(
      tag + " completion instant: Edits reviewed, actions collapsed, focus header Undo, final text",
      complete.heading === "Edits reviewed" &&
        complete.clipH <= 0.5 &&
        complete.clipInert === true &&
        complete.clipAriaHidden === "true" &&
        complete.text === COPY.suggestion &&
        complete.activeInHeader === true &&
        complete.activeClass.includes("rewrite-diff__undo") &&
        complete.longRunning === 0,
      JSON.stringify({ heading: complete.heading, clipH: complete.clipH, inert: complete.clipInert, text: complete.text, active: complete.activeClass, inHeader: complete.activeInHeader, long: complete.longRunning, running: complete.running }),
    );
    await page.waitForTimeout(180);
    const completeLater = await page.evaluate(probeMotion, SECTION);
    record(tag + " reduced completion animations settle immediately", completeLater.running === 0, "running=" + completeLater.running);
    record(
      tag + " reduced completion caption stable",
      Math.abs(complete.noteTop - before.noteTop) <= 1,
      JSON.stringify({ before: Number(before.noteTop.toFixed(2)), after: Number(complete.noteTop.toFixed(2)) }),
    );
    await section.screenshot({ path: path.join(outDir, `reduced-${cfg.theme}-${cfg.width}.png`) });
    await context.close();
  }

  // 3b. Live reduced-motion change settles a running decision and disables transitions.
  {
    const { context, page } = await newPage({ width: 1280, theme: "light", label: "live-reduced" });
    await page.goto(baseUrl + PATH, { waitUntil: "networkidle" });
    const section = page.locator(SECTION);
    const rd = section.locator(".rewrite-diff");
    await section.scrollIntoViewIfNeeded();
    await settleReveal(page, SECTION);
    await page.waitForTimeout(200);
    const before = await page.evaluate(probeMotion, SECTION);
    await rd.locator(".rewrite-diff__accept").click();
    await page.waitForTimeout(35);
    const running = await page.evaluate(probeMotion, SECTION);
    record("live reduced motion: decision animates before preference change", running.running > 0, "running=" + running.running);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForTimeout(350);
    const after = await page.evaluate(probeMotion, SECTION);
    const word = after.words.find((w) => w.text.trim() === "Microsoft Excel");
    record("live reduced motion settles animations", after.running === 0, "running=" + after.running);
    record(
      "live reduced motion keeps readable final state + disables button transitions",
      Boolean(word) && Number(word.opacity) === 1 && (word.filter === "blur(0px)" || word.filter === "none") &&
        maxDuration(after.tapDurations) <= 0.05 && maxDuration(after.changeDurations) <= 0.05 &&
        after.heading === COPY.title && after.editCount === before.editCount - 1,
      JSON.stringify({ word, tap: after.tapDurations, change: after.changeDurations }),
    );
    await context.close();
  }

  // 4. No-JS: SSR copy, original/suggestion tokens, controls, layout and raw HTML.
  for (const width of [375, 1280]) {
    const tag = "no-js/" + width;
    const { context, page } = await newPage({ width, theme: "light", js: false, label: tag });
    await page.goto(baseUrl + PATH, { waitUntil: "load" });
    const section = page.locator(SECTION);
    await section.scrollIntoViewIfNeeded();
    const p = await page.evaluate(probeLayout, SECTION);
    record(tag + " section + component rendered without JS", Boolean(p && !p.missing), JSON.stringify(p && p.missing ? p : "ok"));
    if (p && !p.missing) {
      record(
        tag + " exact copy in SSR DOM (eyebrow/heading/body/title/note)",
        p.copy.eyebrow === COPY.eyebrow &&
          p.copy.heading === COPY.heading &&
          p.copy.body === COPY.body &&
          p.copy.title === COPY.title &&
          p.copy.note === COPY.note,
        JSON.stringify(p.copy),
      );
      record(
        tag + " original + suggestion text rendered without JS",
        p.edits.length >= 2 &&
          p.originalRendered === COPY.original &&
          p.suggestionRendered === COPY.suggestion,
        JSON.stringify({ count: p.edits.length, original: p.originalRendered, suggestion: p.suggestionRendered }),
      );
      record(
        tag + " controls + pager in HTML",
        p.sectionText.includes("Reject") &&
          p.sectionText.includes("Accept") &&
          p.sectionText.includes("Undo") &&
          p.taps.some((t) => t.label === "Previous edit") &&
          p.taps.some((t) => t.label === "Next edit") &&
          p.copy.position === "1 / " + p.edits.length,
        JSON.stringify({ taps: p.taps.map((t) => t.label), pos: p.copy.position }),
      );
      record(
        tag + " no-JS layout: no overflow, component fits, caption visible",
        p.overflow <= 0 &&
          p.sOverflow <= 1 &&
          p.rects.rd.left >= p.rects.col.left - 0.5 &&
          p.rects.rd.right <= p.rects.col.right + 0.5 &&
          p.rects.rd.right <= width + 0.5 &&
          p.noteVisible,
        JSON.stringify({ overflow: p.overflow, rd: [p.rects.rd.left, p.rects.rd.right], col: [p.rects.col.left, p.rects.col.right], noteVisible: p.noteVisible }),
      );
      const lower = p.sectionText.toLowerCase();
      record(
        tag + " honesty copy + no banned demo copy",
        p.copy.eyebrow === COPY.eyebrow &&
          lower.includes("not a screen from the workflow") &&
          lower.includes("synthetic keyword line") &&
          lower.includes("illustration only") &&
          BANNED.every((b) => !lower.includes(b.toLowerCase())),
        "checked",
      );
      await section.screenshot({ path: path.join(outDir, `nojs-${width}.png`) });
    }
    await context.close();
  }
  {
    const raw = await (await fetch(baseUrl + PATH)).text();
    const required = [
      'id="n8n-keyword-review"',
      COPY.eyebrow,
      COPY.heading,
      COPY.body,
      COPY.title,
      COPY.note,
      "ms excel / advanced excel",
      "Microsoft Excel",
      ">sql<",
      ">SQL<",
    ];
    const missing = required.filter((s) => !raw.includes(s));
    record("SSR raw HTML contains section, copy and edit tokens", missing.length === 0, missing.length ? "missing: " + JSON.stringify(missing) : "all present");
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