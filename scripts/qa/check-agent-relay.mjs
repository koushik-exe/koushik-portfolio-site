/**
 * QA: Home Toolkit "Workflow" relay (adapted React Bits AgentRelay).
 * Checks both themes at 320/375/768/1024/1280, stacked vs horizontal layout,
 * contrast, keyboard and roving tabindex, selection + signal pulse, auto-play
 * (cycling, hover pause, user-choice pause, Play/Pause control), reduced motion
 * (including a live preference change), no-JS HTML/layout, layout stability,
 * honesty copy and console errors.
 *
 * Usage (PowerShell):
 *   $env:QA_BASE_URL="http://localhost:3123"; node scripts/qa/check-agent-relay.mjs
 */
import { mkdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { chromium } from "@playwright/test";

import { resolveBaseUrl } from "./lib/qa-paths.mjs";

const baseUrl = resolveBaseUrl();
const outDir = path.join(os.tmpdir(), "koushik-portfolio-qa", "agent-relay");
const SECTION = 'section[aria-labelledby="toolkit-heading"]';
const NAMES = ["Query", "Clean", "Automate", "Explain"];
const TASKS = [
  "SQL · PostgreSQL",
  "Excel · Google Sheets · Python",
  "Python · n8n",
  "Excel · MS PowerPoint · Canva",
];
const HUB_LABEL = "Raw data";
const GROUP_LABEL = "Workflow stages";
const CAPTION =
  "Illustration only: the signal cycles through the steps on its own or marks the step you pick. Real analysis usually passes through several of these steps.";
const BANNED = ["Scout", "Studio", "Forge", "Assign to agent", "Router", "AgentRelay"];
const WIDTHS = [320, 375, 768, 1024, 1280];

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
  if (js) {
    await context.addInitScript((value) => {
      try {
        localStorage.setItem("theme", value);
      } catch {}
    }, theme);
  }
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

/** Waits for any intersecting AnimatedContent wrapper in the Toolkit section. */
async function settleToolkitWrappers(page, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const settled = await page.evaluate((selector) => {
      const section = document.querySelector(selector);
      if (!section) return true;
      const wrappers = Array.from(section.querySelectorAll("[data-animated-content]")).filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.bottom > 0 && rect.top < window.innerHeight;
      });
      return wrappers.every((el) => {
        const cs = getComputedStyle(el);
        const t = cs.transform;
        const identity = t === "none" || t === "matrix(1, 0, 0, 1, 0, 0)";
        return (
          el.style.opacity === "" &&
          el.style.filter === "" &&
          Number(cs.opacity) >= 0.999 &&
          identity &&
          (cs.filter === "none" || cs.filter === "")
        );
      });
    }, SECTION);
    if (settled) return;
    await page.waitForTimeout(80);
  }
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

/* Page-side probe: layout, ARIA state, wire, contrast (canvas-resolved). */
function probeRelay() {
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const rgb = (color) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#000";
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return { r: d[0], g: d[1], b: d[2], a: d[3] / 255 };
  };
  const over = (fg, bg) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, 1, 1);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1, 1);
    ctx.fillStyle = fg;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return { r: d[0], g: d[1], b: d[2], a: 1 };
  };
  const lum = (c) => {
    const f = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  };
  const ratio = (fg, bg) => {
    const bgRgb = rgb(bg);
    const fgRgb = rgb(fg);
    if (!Number.isFinite(bgRgb.a) || !Number.isFinite(fgRgb.a)) return null;
    const solidBg = bgRgb.a < 1 ? over(bg, "#ffffff") : bgRgb;
    const solidFg = fgRgb.a < 1 ? over(fg, bg) : fgRgb;
    const l1 = lum(solidFg);
    const l2 = lum(solidBg);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };

  const section = document.querySelector('section[aria-labelledby="toolkit-heading"]');
  if (!section) return { missing: "section" };
  const relay = section.querySelector(".agent-relay");
  if (!relay) return { missing: "relay", text: (section.innerText || "").slice(0, 160) };
  const diagram = relay.querySelector(".agent-relay__diagram");
  const wires = relay.querySelector(".agent-relay__wires");
  const options = Array.from(relay.querySelectorAll(".agent-relay__option"));
  const caption = document.getElementById("workflow-relay-note");
  const hubLabel = relay.querySelector(".agent-relay__label");
  const hub = relay.querySelector(".agent-relay__hub");
  const hubSvg = hub ? hub.querySelector("svg") : null;
  const card = relay.parentElement?.parentElement ?? relay;
  const cardBg = getComputedStyle(card).backgroundColor;
  const wiresStyle = getComputedStyle(wires);
  const optionInfo = options.map((el) => {
    const cs = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    const name = el.querySelector(".agent-relay__name");
    const task = el.querySelector(".agent-relay__task");
    const mark = el.querySelector(".agent-relay__mark");
    const indicator = el.querySelector(".agent-relay__indicator");
    const indStyle = getComputedStyle(indicator);
    const markStyle = getComputedStyle(mark);
    const bg = cs.backgroundColor;
    return {
      name: name?.textContent?.trim() ?? "",
      task: task?.textContent?.trim() ?? "",
      checked: el.getAttribute("aria-checked"),
      tabIndex: el.tabIndex,
      disabled: el.disabled,
      left: rect.left,
      right: rect.right,
      top: rect.top,
      bottom: rect.bottom,
      width: rect.width,
      height: rect.height,
      nameClip: name ? name.scrollWidth - name.clientWidth : null,
      nameClipV: name ? name.scrollHeight - name.clientHeight : null,
      taskClip: task ? task.scrollWidth - task.clientWidth : null,
      taskClipV: task ? task.scrollHeight - task.clientHeight : null,
      nameContrast: name ? ratio(getComputedStyle(name).color, bg) : null,
      taskContrast: task ? ratio(getComputedStyle(task).color, bg) : null,
      markContrast: ratio(markStyle.color, markStyle.backgroundColor),
      indicatorOpacity: indStyle.opacity,
      indicatorScale: indStyle.scale,
      indicatorContrast: ratio(indStyle.color, bg),
    };
  });
  const wiresRect = wires.getBoundingClientRect();
  const relayRect = relay.getBoundingClientRect();
  const hubRect = hub.getBoundingClientRect();
  const captionRect = caption?.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const baseWires = Array.from(wires.querySelectorAll(":scope > path")).map((p) => p.getAttribute("d"));
  const activeWire = wires.querySelector(":scope > g > path")?.getAttribute("d") ?? null;
  const pulsePaths = Array.from(wires.querySelectorAll(":scope > g > g > path"));
  const runningCount = (els) =>
    els.reduce(
      (n, el) => n + el.getAnimations().filter((a) => a.playState === "running").length,
      0,
    );
  const status = relay.querySelector('[role="status"]');
  const radios = Array.from(relay.querySelectorAll('[role="radio"]'));
  const autoplay = relay.querySelector(".agent-relay__autoplay");
  const autoplayStyle = autoplay ? getComputedStyle(autoplay) : null;
  const autoplayRect = autoplay ? autoplay.getBoundingClientRect() : null;
  const selectedName =
    options
      .find((el) => el.getAttribute("aria-checked") === "true")
      ?.querySelector(".agent-relay__name")
      ?.textContent?.trim() ?? null;
  return {
    missing: null,
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    role: diagram.getAttribute("role"),
    ariaLabel: diagram.getAttribute("aria-label"),
    ariaDescribedBy: diagram.getAttribute("aria-describedby"),
    ariaOrientation: diagram.getAttribute("aria-orientation"),
    ariaDisabled: diagram.getAttribute("aria-disabled"),
    radioCount: radios.length,
    optionInfo,
    caption: caption
      ? {
          text: caption.textContent?.trim() ?? "",
          top: captionRect.top,
          visible:
            captionRect.width > 0 &&
            captionRect.height > 0 &&
            getComputedStyle(caption).visibility === "visible",
          contrast: ratio(getComputedStyle(caption).color, cardBg),
        }
      : null,
    hubLabel: hubLabel
      ? {
          text: hubLabel.textContent?.trim() ?? "",
          visible: hubLabel.getBoundingClientRect().width > 0,
          contrast: ratio(getComputedStyle(hubLabel).color, cardBg),
        }
      : null,
    hub: { width: hubRect.width, height: hubRect.height },
    relayRect: { left: relayRect.left, right: relayRect.right, width: relayRect.width, height: relayRect.height },
    cardRect: { left: cardRect.left, right: cardRect.right, top: cardRect.top, width: cardRect.width, height: cardRect.height, bg: cardBg },
    stacked: wiresStyle.display === "none",
    wiresDisplay: wiresStyle.display,
    wiresHeight: wiresRect.height,
    columns: getComputedStyle(diagram).gridTemplateColumns.trim().split(/\s+/).filter(Boolean).length,
    baseWires,
    activeWire,
    pulseCount: pulsePaths.length,
    pulseOpacity: pulsePaths.map((p) => p.getAttribute("opacity")),
    pulseRunning: runningCount(pulsePaths),
    hubRunning: runningCount(hubSvg ? [hubSvg] : []),
    animations: relay.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length,
    selectedName,
    autoplay:
      autoplay && autoplayStyle && autoplayRect
        ? {
            text: autoplay.textContent?.trim() ?? "",
            visible:
              autoplayStyle.display !== "none" &&
              autoplayRect.width > 0 &&
              autoplayRect.height > 0,
            display: autoplayStyle.display,
            width: autoplayRect.width,
            height: autoplayRect.height,
            disabled: autoplay.disabled,
            contrast: ratio(autoplayStyle.color, cardBg),
          }
        : null,
    statusCount: relay.querySelectorAll('[role="status"]').length,
    statusText: status ? status.textContent.trim() : null,
    statusLive: status?.getAttribute("aria-live") ?? null,
    statusAtomic: status?.getAttribute("aria-atomic") ?? null,
    relayText: relay.innerText || "",
  };
}

/* Focus state probe (after keyboard navigation). */
function probeFocus() {
  const el = document.activeElement;
  if (!el) return null;
  const cs = getComputedStyle(el);
  const option = el.closest(".agent-relay__option");
  const card = el.closest(".agent-relay")?.parentElement?.parentElement;
  const bg = card ? getComputedStyle(card).backgroundColor : "#ffffff";
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const rgb = (color) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#000";
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return { r: d[0], g: d[1], b: d[2], a: d[3] / 255 };
  };
  const lum = (c) => {
    const f = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  };
  const ratio = (fg, bgc) => {
    const a = rgb(fg);
    const b = rgb(bgc);
    if (!Number.isFinite(a.a) || !Number.isFinite(b.a)) return null;
    const l1 = lum(a);
    const l2 = lum(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };
  return {
    tag: el.tagName,
    option: Boolean(option),
    name: el.querySelector(".agent-relay__name")?.textContent?.trim() ?? "",
    focusVisible: el.matches(":focus-visible"),
    outlineStyle: cs.outlineStyle,
    outlineWidth: cs.outlineWidth,
    outlineOffset: cs.outlineOffset,
    outlineColor: cs.outlineColor,
    outlineContrast: ratio(cs.outlineColor, bg),
    checked: el.getAttribute("aria-checked"),
  };
}

function clipSummary(p) {
  return p.optionInfo
    .map((o) => Number(o.nameClip).toFixed(1) + "/" + Number(o.taskClip).toFixed(1))
    .join(", ");
}

function summarize(p) {
  if (!p || p.missing) return "probe missing: " + JSON.stringify(p);
  return JSON.stringify({
    overflow: p.overflow,
    stacked: p.stacked,
    columns: p.columns,
    width: Number(p.relayRect.width.toFixed(1)),
    cardWidth: Number(p.cardRect.width.toFixed(1)),
    activeWireIndex: p.baseWires.indexOf(p.activeWire),
    animations: p.animations,
    status: p.statusText,
    captionTop: Number((p.caption?.top ?? 0).toFixed(1)),
  });
}

async function run() {
  await mkdir(outDir, { recursive: true });
  await waitForServer();
  browser = await chromium.launch();

  // 1. Layout, ARIA, copy and contrast at every width and theme.
  for (const theme of ["light", "dark"]) {
    for (const width of WIDTHS) {
      const { context, page } = await newPage({ width, theme });
      await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
      const section = page.locator(SECTION);
      await section.scrollIntoViewIfNeeded();
      await settleToolkitWrappers(page);
      const p = await page.evaluate(probeRelay);
      const tag = "layout/" + theme + "/" + width;
      record(tag + " relay present", Boolean(p && !p.missing), summarize(p));
      if (p && !p.missing) {
        record(tag + " radiogroup semantics", p.role === "radiogroup" && p.ariaLabel === GROUP_LABEL && p.ariaDescribedBy === "workflow-relay-note" && p.ariaOrientation === "vertical", JSON.stringify({ role: p.role, label: p.ariaLabel, describedBy: p.ariaDescribedBy }));
        record(tag + " four radios", p.radioCount === 4 && p.optionInfo.length === 4, p.optionInfo.map((o) => o.name).join(", "));
        record(tag + " names + tasks match copy", p.optionInfo.every((o, i) => o.name === NAMES[i] && o.task === TASKS[i]), p.optionInfo.map((o) => o.name + "=" + o.task).join(" | "));
        record(tag + " default selection Query with roving tabindex", p.optionInfo.every((o, i) => o.checked === (i === 0 ? "true" : "false") && o.tabIndex === (i === 0 ? 0 : -1)), p.optionInfo.map((o) => o.checked + "/" + o.tabIndex).join(", "));
        record(tag + " no horizontal overflow", p.overflow <= 0, p.overflow + "px");
        record(tag + " relay and options inside card + viewport", p.optionInfo.every((o) => o.left >= -0.5 && o.right <= width + 0.5 && o.width > 0 && o.height >= 44), p.optionInfo.map((o) => Number(o.width.toFixed(1)) + "x" + Number(o.height.toFixed(1))).join(", "));
        record(tag + " names + tasks not clipped", p.optionInfo.every((o) => o.nameClip <= 1 && o.nameClipV <= 1 && o.taskClip <= 1 && o.taskClipV <= 1), clipSummary(p) + " | heights " + p.optionInfo.map((o) => Number(o.height.toFixed(1))).join(","));
        const expectStacked = p.relayRect.width <= 379;
        record(tag + " responsive mode matches container width", p.stacked === expectStacked && (expectStacked ? p.wiresDisplay === "none" && p.columns === 1 : p.wiresDisplay !== "none" && p.columns === 3 && p.wiresHeight > 0), JSON.stringify({ relayWidth: Number(p.relayRect.width.toFixed(1)), stacked: p.stacked, columns: p.columns, wires: p.wiresDisplay }));
        record(tag + " hub label", p.hubLabel?.text === HUB_LABEL && p.hubLabel.visible, JSON.stringify(p.hubLabel));
        record(tag + " caption visible and describes relay", p.caption?.text === CAPTION && p.caption.visible, JSON.stringify(p.caption));
        record(tag + " no demo copy", BANNED.every((word) => !p.relayText.includes(word)), BANNED.filter((word) => p.relayText.includes(word)).join(", "));
        record(tag + " status region mounted empty at rest", p.statusCount === 1 && p.statusText === "" && p.statusLive === "polite" && p.statusAtomic === "true", JSON.stringify({ count: p.statusCount, text: p.statusText, live: p.statusLive, atomic: p.statusAtomic }));
        record(tag + " selected wire + indicator", p.baseWires.indexOf(p.activeWire) === 0 && p.pulseCount === 4 && p.optionInfo[0].indicatorOpacity === "1" && p.optionInfo.slice(1).every((o) => o.indicatorOpacity === "0"), JSON.stringify({ wire: p.baseWires.indexOf(p.activeWire), pulse: p.pulseCount, ind: p.optionInfo.map((o) => o.indicatorOpacity) }));
        record(tag + " autoplay control visible with Pause label", p.autoplay !== null && p.autoplay.visible && p.autoplay.text === "Pause animation" && !p.autoplay.disabled && p.autoplay.height >= 24, JSON.stringify(p.autoplay));
        record(tag + " autoplay control contrast AA", p.autoplay?.contrast !== null && p.autoplay.contrast >= 4.5, p.autoplay?.contrast?.toFixed(2));
        record(tag + " name contrast AA", p.optionInfo.every((o) => o.nameContrast !== null && o.nameContrast >= 4.5), p.optionInfo.map((o) => o.nameContrast?.toFixed(2)).join(", "));
        record(tag + " task contrast AA", p.optionInfo.every((o) => o.taskContrast !== null && o.taskContrast >= 4.5), p.optionInfo.map((o) => o.taskContrast?.toFixed(2)).join(", "));
        record(tag + " hub label contrast AA", p.hubLabel?.contrast !== null && p.hubLabel.contrast >= 4.5, p.hubLabel?.contrast?.toFixed(2));
        record(tag + " caption contrast AA", p.caption?.contrast !== null && p.caption.contrast >= 4.5, p.caption?.contrast?.toFixed(2));
        record(tag + " selected mark + check contrast", p.optionInfo[0].markContrast !== null && p.optionInfo[0].markContrast >= 3 && p.optionInfo[0].indicatorContrast !== null && p.optionInfo[0].indicatorContrast >= 3, JSON.stringify({ mark: p.optionInfo[0].markContrast?.toFixed(2), check: p.optionInfo[0].indicatorContrast?.toFixed(2) }));
        record(tag + " all marks contrast", p.optionInfo.every((o) => o.markContrast !== null && o.markContrast >= 3), p.optionInfo.map((o) => o.markContrast?.toFixed(2)).join(", "));
      }
      if (width !== 1024) {
        const card = page.locator(SECTION + " .agent-relay").locator("xpath=ancestor::div[contains(concat(' ', normalize-space(@class), ' '), ' rounded-2xl ')][1]");
        await card.screenshot({ path: path.join(outDir, "relay-" + theme + "-" + width + ".png") });
      }
      await context.close();
    }
  }

  // 2. Interaction, keyboard, focus ring and motion (both themes at 1280, plus 375 light).
  const interactionCases = [
    { theme: "light", width: 1280 },
    { theme: "dark", width: 1280 },
    { theme: "light", width: 375 },
  ];
  for (const cfg of interactionCases) {
    const { context, page } = await newPage(cfg);
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    const relay = page.locator(SECTION + " .agent-relay");
    await relay.scrollIntoViewIfNeeded();
    await settleToolkitWrappers(page);
    const tag = "interact/" + cfg.theme + "/" + cfg.width;
    const before = await page.evaluate(probeRelay);
    record(tag + " autoplay active before interaction", before.selectedName === "Query" && before.autoplay?.visible === true && before.autoplay?.text === "Pause animation", JSON.stringify({ selected: before.selectedName, autoplay: before.autoplay?.text }));
    record(tag + " status empty before click", before.statusCount === 1 && before.statusText === "", JSON.stringify({ count: before.statusCount, text: before.statusText }));

    await page.getByRole("radio", { name: /^Clean/ }).click();
    await page.waitForTimeout(60);
    const during = await page.evaluate(probeRelay);
    record(tag + " click Clean updates checked + roving tabindex", during.optionInfo[1].checked === "true" && during.optionInfo[0].checked === "false" && during.optionInfo[1].tabIndex === 0 && during.optionInfo[0].tabIndex === -1, during.optionInfo.map((o) => o.checked + "/" + o.tabIndex).join(", "));
    record(tag + " active wire follows Clean", during.baseWires.indexOf(during.activeWire) === 1, during.baseWires.indexOf(during.activeWire));
    record(tag + " signal pulse + hub spin run after click", during.pulseRunning === 4 && during.hubRunning === 1, JSON.stringify({ pulse: during.pulseRunning, hub: during.hubRunning }));
    record(tag + " caption stable during pulse", Math.abs((during.caption?.top ?? 0) - (before.caption?.top ?? 0)) < 0.5 && Math.abs(during.cardRect.height - before.cardRect.height) < 0.5, JSON.stringify({ before: before.caption?.top, during: during.caption?.top, h: [before.cardRect.height, during.cardRect.height] }));
    await page.locator(SECTION + " .agent-relay").locator("xpath=ancestor::div[contains(concat(' ', normalize-space(@class), ' '), ' rounded-2xl ')][1]").screenshot({ path: path.join(outDir, "relay-" + cfg.theme + "-" + cfg.width + "-clean.png") });
    await page.waitForTimeout(1100);
    const after = await page.evaluate(probeRelay);
    record(tag + " animations finish + clean up", after.animations === 0 && after.pulseRunning === 0 && after.hubRunning === 0 && after.pulseOpacity.every((v) => v === "0"), JSON.stringify({ animations: after.animations, pulse: after.pulseRunning, hub: after.hubRunning, opacity: after.pulseOpacity }));
    record(tag + " selected indicator visible", after.optionInfo[1].indicatorOpacity === "1" && after.optionInfo[0].indicatorOpacity === "0", JSON.stringify(after.optionInfo.map((o) => o.indicatorOpacity)));
    record(tag + " status region announces selection", after.statusText === "Clean selected.", JSON.stringify({ text: after.statusText, live: after.statusLive, atomic: after.statusAtomic }));
    record(tag + " user choice pauses autoplay with Play label", after.autoplay?.visible === true && after.autoplay?.text === "Play animation" && after.selectedName === "Clean", JSON.stringify({ text: after.autoplay?.text, selected: after.selectedName }));
    record(tag + " name contrast AA after selection", after.optionInfo.every((o) => o.nameContrast !== null && o.nameContrast >= 4.5), after.optionInfo.map((o) => o.nameContrast?.toFixed(2)).join(", "));
    record(tag + " task contrast AA after selection", after.optionInfo.every((o) => o.taskContrast !== null && o.taskContrast >= 4.5), after.optionInfo.map((o) => o.taskContrast?.toFixed(2)).join(", "));
    record(tag + " selected mark + check contrast after selection", after.optionInfo[1].markContrast !== null && after.optionInfo[1].markContrast >= 3 && after.optionInfo[1].indicatorContrast !== null && after.optionInfo[1].indicatorContrast >= 3, JSON.stringify({ mark: after.optionInfo[1].markContrast?.toFixed(2), check: after.optionInfo[1].indicatorContrast?.toFixed(2) }));
    record(tag + " text still unclipped after selection", after.optionInfo.every((o) => o.nameClip <= 1 && o.nameClipV <= 1 && o.taskClip <= 1 && o.taskClipV <= 1), clipSummary(after));
    record(tag + " caption stable after pulse", Math.abs((after.caption?.top ?? 0) - (before.caption?.top ?? 0)) < 0.5, JSON.stringify({ before: before.caption?.top, after: after.caption?.top }));

    // Keyboard: roving focus moves with selection, wraps, Home/End.
    // Focus starts on the selected Clean; the presses then walk forward, wrap,
    // walk back and jump to Home/End.
    const expectedOrder = ["Automate", "Explain", "Query", "Explain", "Automate", "Query", "Explain"];
    await page.getByRole("radio", { name: /^Clean/ }).focus();
    const presses = ["ArrowDown", "ArrowDown", "ArrowDown", "ArrowUp", "ArrowUp", "Home", "End"];
    let keyboardOk = true;
    const keyboardLog = [];
    for (let i = 0; i < presses.length; i += 1) {
      await page.keyboard.press(presses[i]);
      await page.waitForTimeout(40);
      const f = await page.evaluate(probeFocus);
      const nameOk = f?.option && f.name === expectedOrder[i];
      const checked = await page.getByRole("radio", { name: new RegExp("^" + expectedOrder[i]) }).getAttribute("aria-checked");
      const ok = Boolean(nameOk && checked === "true" && f.checked === "true");
      if (!ok) keyboardOk = false;
      keyboardLog.push(presses[i] + "->" + (f?.name ?? "?") + "/" + checked);
    }
    record(tag + " keyboard arrows wrap + Home/End", keyboardOk, keyboardLog.join(" "));
    await page.keyboard.press("ArrowDown");
    await page.waitForTimeout(120);
    const focus = await page.evaluate(probeFocus);
    record(tag + " focus ring 2px + visible", focus?.focusVisible === true && focus?.outlineStyle === "solid" && focus?.outlineWidth === "2px", JSON.stringify(focus));
    record(tag + " focus ring contrast >= 3:1", focus?.outlineContrast !== null && focus?.outlineContrast >= 3, focus?.outlineContrast?.toFixed(2));
    await page.locator(SECTION + " .agent-relay").screenshot({ path: path.join(outDir, "relay-" + cfg.theme + "-" + cfg.width + "-focus.png") });
    await context.close();
  }

  // 2b. Auto-play: cycles stages, pauses on hover and on a user pick, and the
  // visible Play/Pause control resumes or stops the cycle.
  {
    const { context, page } = await newPage({ width: 1280, theme: "light" });
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    const relay = page.locator(SECTION + " .agent-relay");
    await relay.scrollIntoViewIfNeeded();
    await settleToolkitWrappers(page);
    await page.waitForTimeout(150);
    const initial = await page.evaluate(probeRelay);
    record("autoplay starts on Query with Pause label", initial.selectedName === "Query" && initial.autoplay?.text === "Pause animation", JSON.stringify({ selected: initial.selectedName, autoplay: initial.autoplay?.text }));

    const seen = [initial.selectedName];
    let pulseSeen = false;
    const deadline = Date.now() + 14000;
    while (seen.length < 4 && Date.now() < deadline) {
      await page.waitForTimeout(200);
      const p = await page.evaluate(probeRelay);
      if (p.pulseRunning > 0 && p.hubRunning > 0) pulseSeen = true;
      if (p.selectedName && p.selectedName !== seen[seen.length - 1]) seen.push(p.selectedName);
    }
    record("autoplay cycles Query, Clean, Automate, Explain", seen.join(",") === NAMES.join(","), seen.join(","));
    record("autoplay steps run pulse + hub spin", pulseSeen, String(pulseSeen));
    const autoStatus = await page.evaluate(probeRelay);
    record("autoplay does not announce steps", autoStatus.statusText === "", JSON.stringify(autoStatus.statusText));

    const box = await relay.boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + Math.min(box.height / 2, 40));
    await page.waitForTimeout(150);
    const hover1 = await page.evaluate(probeRelay);
    await page.waitForTimeout(3300);
    const hover2 = await page.evaluate(probeRelay);
    record("hover pauses autoplay", hover1.selectedName === hover2.selectedName, JSON.stringify({ before: hover1.selectedName, after: hover2.selectedName }));
    await page.mouse.move(4, 4);
    await page.waitForTimeout(3300);
    const resumed = await page.evaluate(probeRelay);
    record("leaving hover resumes autoplay", resumed.selectedName !== hover2.selectedName, JSON.stringify({ before: hover2.selectedName, after: resumed.selectedName }));

    await page.getByRole("radio", { name: /^Clean/ }).click();
    await page.waitForTimeout(150);
    const picked = await page.evaluate(probeRelay);
    record("click picks stage and pauses with Play label", picked.selectedName === "Clean" && picked.autoplay?.text === "Play animation" && picked.autoplay?.visible === true, JSON.stringify({ selected: picked.selectedName, autoplay: picked.autoplay?.text }));
    await page.waitForTimeout(3300);
    const held = await page.evaluate(probeRelay);
    record("picked stage holds past the interval", held.selectedName === "Clean", held.selectedName);

    await page.getByRole("button", { name: "Play animation" }).click();
    await page.mouse.move(4, 4);
    await page.waitForTimeout(3300);
    const played = await page.evaluate(probeRelay);
    record("Play control resumes autoplay", played.selectedName === "Automate" && played.autoplay?.text === "Pause animation", JSON.stringify({ selected: played.selectedName, autoplay: played.autoplay?.text }));
    await page.getByRole("button", { name: "Pause animation" }).click();
    await page.mouse.move(4, 4);
    await page.waitForTimeout(3300);
    const paused = await page.evaluate(probeRelay);
    record("Pause control stops autoplay", paused.selectedName === "Automate" && paused.autoplay?.text === "Play animation", JSON.stringify({ selected: paused.selectedName, autoplay: paused.autoplay?.text }));

    await page.getByRole("radio", { name: /^Automate/ }).focus();
    await page.keyboard.press("Tab");
    const controlFocus = await page.evaluate(probeFocus);
    record("autoplay control focus ring 2px + visible", controlFocus?.focusVisible === true && controlFocus?.outlineStyle === "solid" && controlFocus?.outlineWidth === "2px", JSON.stringify(controlFocus));
    record("autoplay control focus ring contrast >= 3:1", controlFocus?.outlineContrast !== null && controlFocus.outlineContrast >= 3, controlFocus?.outlineContrast?.toFixed(2));

    // Keyboard activation of Play must clear the radio-focus pause.
    await page.keyboard.press("Enter");
    await page.waitForTimeout(3300);
    const keyboardPlayed = await page.evaluate(probeRelay);
    record("keyboard Enter on Play resumes autoplay", keyboardPlayed.selectedName === "Explain" && keyboardPlayed.autoplay?.text === "Pause animation", JSON.stringify({ selected: keyboardPlayed.selectedName, autoplay: keyboardPlayed.autoplay?.text }));

    // Keyboard focus inside the radio group pauses the cycle.
    await page.keyboard.press("Shift+Tab");
    await page.waitForTimeout(3300);
    const keyboardHeld = await page.evaluate(probeRelay);
    record("keyboard focus in radio group pauses autoplay", keyboardHeld.selectedName === "Explain", keyboardHeld.selectedName);

    // Moving focus from the radio group to the control clears the pause.
    await page.keyboard.press("Tab");
    await page.waitForTimeout(3300);
    const keyboardResumed = await page.evaluate(probeRelay);
    record("focus on control clears radio-focus pause", keyboardResumed.selectedName === "Query", keyboardResumed.selectedName);

    // Clicking the stage already shown still hands control to the user.
    await page.getByRole("radio", { name: /^Query/ }).click();
    await page.waitForTimeout(150);
    const samePick = await page.evaluate(probeRelay);
    record("clicking selected stage pauses with Play label", samePick.selectedName === "Query" && samePick.autoplay?.text === "Play animation", JSON.stringify({ selected: samePick.selectedName, autoplay: samePick.autoplay?.text }));
    await page.mouse.move(4, 4);
    await page.waitForTimeout(3300);
    const sameHeld = await page.evaluate(probeRelay);
    record("selected-stage click holds past the interval", sameHeld.selectedName === "Query", sameHeld.selectedName);

    await page.locator(SECTION + " .agent-relay").screenshot({ path: path.join(outDir, "relay-light-1280-autoplay-paused.png") });
    await context.close();
  }

  // 3. Reduced motion: no auto-play, no pulse, final state immediate, caption stable.
  for (const cfg of [
    { theme: "light", width: 1280 },
    { theme: "dark", width: 1280 },
    { theme: "light", width: 375 },
  ]) {
    const { context, page } = await newPage({ ...cfg, reducedMotion: "reduce" });
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    const relay = page.locator(SECTION + " .agent-relay");
    await relay.scrollIntoViewIfNeeded();
    await settleToolkitWrappers(page);
    await page.waitForTimeout(300);
    const tag = "reduced/" + cfg.theme + "/" + cfg.width;
    const before = await page.evaluate(probeRelay);
    record(tag + " autoplay control hidden", before.autoplay === null || before.autoplay.visible === false, JSON.stringify({ display: before.autoplay?.display, visible: before.autoplay?.visible }));
    if (cfg.theme === "light" && cfg.width === 1280) {
      await page.waitForTimeout(3300);
      const still = await page.evaluate(probeRelay);
      record("reduced autoplay stays on Query past interval", still.selectedName === "Query" && still.animations === 0 && still.pulseRunning === 0, JSON.stringify({ selected: still.selectedName, animations: still.animations }));
    }
    await page.getByRole("radio", { name: /^Automate/ }).click();
    await page.waitForTimeout(80);
    const p = await page.evaluate(probeRelay);
    record(tag + " selection immediate", p.optionInfo[2].checked === "true" && p.optionInfo[0].checked === "false", p.optionInfo.map((o) => o.checked).join(","));
    record(tag + " active wire follows selection without motion", p.baseWires.indexOf(p.activeWire) === 2, p.baseWires.indexOf(p.activeWire));
    record(tag + " indicator in final state", p.optionInfo[2].indicatorOpacity === "1" && p.optionInfo[2].indicatorScale === "1", p.optionInfo[2].indicatorOpacity + "/" + p.optionInfo[2].indicatorScale);
    record(tag + " no pulse or spin animations", p.animations === 0 && p.pulseRunning === 0 && p.hubRunning === 0 && p.pulseOpacity.every((v) => v === "0"), JSON.stringify({ animations: p.animations, pulse: p.pulseRunning, hub: p.hubRunning, opacity: p.pulseOpacity }));
    record(tag + " caption does not shift", Math.abs((p.caption?.top ?? 0) - (before.caption?.top ?? 0)) < 0.5, JSON.stringify({ before: before.caption?.top, after: p.caption?.top }));
    await relay.screenshot({ path: path.join(outDir, "relay-" + cfg.theme + "-" + cfg.width + "-reduced.png") });
    await context.close();
  }

  // 4. Live preference change cancels an in-flight pulse.
  {
    const { context, page } = await newPage({ theme: "light", width: 1280 });
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    const relay = page.locator(SECTION + " .agent-relay");
    await relay.scrollIntoViewIfNeeded();
    await settleToolkitWrappers(page);
    await page.getByRole("radio", { name: /^Explain/ }).click();
    await page.waitForTimeout(60);
    const running = await page.evaluate(probeRelay);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForTimeout(300);
    const cancelled = await page.evaluate(probeRelay);
    record("reduced live change cancels running pulse", running.pulseRunning > 0 && running.hubRunning > 0 && cancelled.pulseRunning === 0 && cancelled.hubRunning === 0, JSON.stringify({ running: [running.pulseRunning, running.hubRunning], cancelled: [cancelled.pulseRunning, cancelled.hubRunning] }));
    record("reduced live change keeps selection", cancelled.optionInfo[3].checked === "true" && cancelled.baseWires.indexOf(cancelled.activeWire) === 3, cancelled.optionInfo.map((o) => o.checked).join(","));
    await context.close();
  }

  // 5. No-JS: HTML-first copy, ARIA state and responsive layout work without scripts.
  for (const width of [375, 1280]) {
    const { context, page } = await newPage({ width, theme: "light", js: false });
    await page.goto(baseUrl + "/", { waitUntil: "domcontentloaded" });
    const section = page.locator(SECTION);
    await section.scrollIntoViewIfNeeded();
    const p = await page.evaluate(probeRelay);
    const tag = "no-js/" + width;
    record(tag + " relay rendered in HTML", Boolean(p && !p.missing), summarize(p));
    if (p && !p.missing) {
      record(tag + " copy in HTML", p.optionInfo.map((o) => o.name).join(",") === NAMES.join(",") && p.optionInfo.every((o, i) => o.task === TASKS[i]) && p.hubLabel?.text === HUB_LABEL && p.caption?.text === CAPTION, p.optionInfo.map((o) => o.name).join(","));
      record(tag + " initial selection in HTML", p.optionInfo[0].checked === "true" && p.optionInfo.slice(1).every((o) => o.checked === "false"), p.optionInfo.map((o) => o.checked).join(","));
      record(tag + " options visible + target size + unclipped", p.optionInfo.every((o) => o.height >= 44 && o.width > 0 && o.nameClip <= 1 && o.nameClipV <= 1 && o.taskClip <= 1 && o.taskClipV <= 1), p.optionInfo.map((o) => Number(o.height.toFixed(1))).join(",") + " | " + clipSummary(p));
      record(tag + " status region present empty", p.statusCount === 1 && p.statusText === "", JSON.stringify({ count: p.statusCount, text: p.statusText }));
      record(tag + " no horizontal overflow", p.overflow <= 0, p.overflow + "px");
      const expectStacked = p.relayRect.width <= 379;
      record(tag + " CSS layout matches container (no JS)", p.stacked === expectStacked, JSON.stringify({ width: Number(p.relayRect.width.toFixed(1)), stacked: p.stacked, columns: p.columns }));
      record(tag + " pulse hidden at rest without JS", p.pulseOpacity.every((v) => v === "0") && p.animations === 0, p.pulseOpacity.join(","));
    }
    await page.locator(SECTION + " .agent-relay").screenshot({ path: path.join(outDir, "relay-nojs-" + width + ".png") });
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
