/**
 * QA: Home page Toolkit section ("The analyst stack") MagicBento grid.
 * Real-browser checks for layout/themes, contrast, honesty, interaction,
 * reduced motion, no-JS HTML-first rendering, keyboard/focus, CLS and errors.
 *
 * Usage (PowerShell):
 *   $env:QA_BASE_URL="http://localhost:3123"; node scripts/qa/check-toolkit.mjs
 */
import { chromium } from "@playwright/test";

import { resolveBaseUrl } from "./lib/qa-paths.mjs";

const baseUrl = resolveBaseUrl();
const EXPECTED_TITLES = ["SQL", "Excel", "Python", "PostgreSQL"];
const EXPECTED_LABELS = ["Query", "Spreadsheets", "Programming", "Database"];
const EXPECTED_DETAILS = [
  "databases & querying",
  "advanced",
  "scripting, automation, file handling",
  "databases & querying",
];
const CAPTION = "Illustrative artwork · not live data";

const rows = [];
const allErrors = [];
let browser;

function record(group, name, pass, measured) {
  rows.push({ group, name, pass: Boolean(pass), measured: String(measured) });
}

function fmtNum(value, digits = 2) {
  return typeof value === "number" && Number.isFinite(value)
    ? value.toFixed(digits)
    : String(value);
}

function themeInit(theme) {
  return { fn: (value) => localStorage.setItem("theme", value), arg: theme };
}

async function openPage(options, initScripts, label) {
  const context = await browser.newContext(options);
  for (const script of initScripts) {
    if (typeof script === "function") await context.addInitScript(script);
    else await context.addInitScript(script.fn, script.arg);
  }
  const page = await context.newPage();
  page.on("pageerror", (err) => {
    allErrors.push(`[${label}] pageerror: ${err.message}`);
  });
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const loc = msg.location()?.url ?? "";
    const text = msg.text();
    if (loc.includes("/_vercel/insights") || text.includes("/_vercel/insights")) return;
    allErrors.push(`[${label}] console.error: ${text}${loc ? ` @ ${loc}` : ""}`);
  });
  return { context, page };
}

async function waitForServer() {
  let lastError;
  for (let attempt = 0; attempt < 15; attempt += 1) {
    try {
      const response = await fetch(`${baseUrl}/`);
      if (response.ok) return;
      lastError = new Error(`HTTP ${response.status}`);
    } catch (error) {
      lastError = error;
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  throw lastError ?? new Error("Server unreachable");
}

/* -------------------------------------------------------------------------- */
/* Page-side probes                                                           */
/* -------------------------------------------------------------------------- */

/** Collects layout, copy, theme surface, contrast and honesty data. */
function collectLayoutProbe() {
  const parseColor = (input) => {
    const text = String(input || "").trim().toLowerCase();
    const hex = /^#([0-9a-f]{3,8})$/.exec(text);
    if (hex) {
      let h = hex[1];
      if (h.length === 3 || h.length === 4) {
        h = h.split("").map((c) => c + c).join("");
      }
      return {
        r: parseInt(h.slice(0, 2), 16),
        g: parseInt(h.slice(2, 4), 16),
        b: parseInt(h.slice(4, 6), 16),
        a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1,
      };
    }
    const fn = /^(rgba?|oklab|oklch)\(([^)]*)\)$/.exec(text);
    if (!fn) return null;
    const kind = fn[1];
    const [main, alphaRaw] = fn[2].split("/").map((s) => s.trim());
    let alpha = 1;
    if (alphaRaw !== undefined) {
      alpha = alphaRaw.endsWith("%") ? parseFloat(alphaRaw) / 100 : parseFloat(alphaRaw);
    }
    const parts = main
      .replace(/,/g, " ")
      .trim()
      .split(/\s+/)
      .map((p) => parseFloat(p));
    if (kind === "rgb" || kind === "rgba") {
      const scale = main.includes("%") ? 255 : 1;
      return {
        r: parts[0] * scale,
        g: parts[1] * scale,
        b: parts[2] * scale,
        a: parts.length > 3 ? parts[3] : alpha,
      };
    }
    let L;
    let A;
    let B;
    if (kind === "oklab") {
      L = parts[0];
      A = parts[1];
      B = parts[2];
    } else {
      L = parts[0];
      const C = parts[1];
      const H = (parts[2] * Math.PI) / 180;
      A = C * Math.cos(H);
      B = C * Math.sin(H);
    }
    if (![L, A, B].every((n) => Number.isFinite(n))) return null;
    const l_ = L + 0.3963377774 * A + 0.2158037573 * B;
    const m_ = L - 0.1055613458 * A - 0.0638541728 * B;
    const s_ = L - 0.0894841775 * A - 1.291485548 * B;
    const l = l_ ** 3;
    const m = m_ ** 3;
    const s = s_ ** 3;
    const lr = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    const lg = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    const lb = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
    const encode = (c) => {
      const x = Math.min(1, Math.max(0, c));
      return 255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055);
    };
    return { r: encode(lr), g: encode(lg), b: encode(lb), a: alpha };
  };
  const composite = (fg, bg) => {
    const a = Number.isFinite(fg.a) ? fg.a : 1;
    return {
      r: fg.r * a + bg.r * (1 - a),
      g: fg.g * a + bg.g * (1 - a),
      b: fg.b * a + bg.b * (1 - a),
      a: 1,
    };
  };
  const toLinear = (c255) => {
    const c = c255 / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  const luminance = (c) =>
    0.2126 * toLinear(c.r) + 0.7152 * toLinear(c.g) + 0.0722 * toLinear(c.b);
  const contrast = (fg, bg) => {
    const l1 = luminance(fg);
    const l2 = luminance(bg);
    const hi = Math.max(l1, l2);
    const lo = Math.min(l1, l2);
    return (hi + 0.05) / (lo + 0.05);
  };
  const rgbStr = (c) =>
    c ? `rgb(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)})` : null;

  const section = document.querySelector('section[aria-labelledby="toolkit-heading"]');
  if (!section) return { missing: "section" };
  const grid = section.querySelector(".magic-bento");
  if (!grid) return { missing: "grid" };
  const cells = Array.from(grid.querySelectorAll(".magic-bento__cell"));
  const cards = Array.from(grid.querySelectorAll(".magic-bento__card"));
  const cs = getComputedStyle(grid);
  const template = cs.gridTemplateColumns.trim();
  const columnCount = template ? template.split(/\s+/).length : 0;

  const cellInfo = cells.map((cell) => {
    const r = cell.getBoundingClientRect();
    const s = getComputedStyle(cell);
    return {
      x: r.left,
      y: r.top,
      w: r.width,
      h: r.height,
      right: r.right,
      bottom: r.bottom,
      opacity: Number(s.opacity),
      visible:
        Number(s.opacity) >= 0.999 &&
        r.height > 100 &&
        s.visibility === "visible" &&
        s.display !== "none",
    };
  });
  const overlaps = [];
  for (let i = 0; i < cellInfo.length; i += 1) {
    for (let j = i + 1; j < cellInfo.length; j += 1) {
      const a = cellInfo[i];
      const b = cellInfo[j];
      const ox = Math.min(a.right, b.right) - Math.max(a.x, b.x);
      const oy = Math.min(a.bottom, b.bottom) - Math.max(a.y, b.y);
      if (ox > 0.5 && oy > 0.5) overlaps.push(`${i}-${j}(${ox.toFixed(1)}x${oy.toFixed(1)})`);
    }
  }

  const texts = (sel) =>
    Array.from(grid.querySelectorAll(sel)).map((n) => (n.textContent || "").trim());
  const titles = texts(".magic-bento__title");
  const labels = texts(".magic-bento__label");
  const descriptions = texts(".magic-bento__description");

  const caption = Array.from(section.querySelectorAll("p")).find(
    (p) => (p.textContent || "").trim() === "Illustrative artwork · not live data",
  );
  let captionVisible = false;
  if (caption) {
    const rect = caption.getBoundingClientRect();
    const s = getComputedStyle(caption);
    captionVisible =
      rect.width > 0 &&
      rect.height > 0 &&
      s.visibility === "visible" &&
      s.display !== "none" &&
      Number(s.opacity) >= 0.99;
  }

  const sectionText = section.innerText || "";
  const banned = [
    "$48.2k",
    "+18%",
    "Oct 1",
    "Maya",
    "Leo",
    "Push to main",
    "Install, Build",
  ];
  const bannedHits = banned.filter((t) => sectionText.includes(t));
  const bentoText = grid.innerText || "";
  const bentoTextContent = grid.textContent || "";
  const bentoDollar = /\$/.test(bentoText) || /\$/.test(bentoTextContent);
  const bentoPercent = /%/.test(bentoText) || /%/.test(bentoTextContent);

  // Resolve each card's surface from its rendered gradient's first color stop,
  // composited over the page background token; fall back to the --card token.
  const tokens = { bg: null, card: null };
  const probeHolder = cards[0] ?? grid;
  const probe = document.createElement("span");
  probe.style.cssText =
    "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;visibility:hidden;";
  probeHolder.appendChild(probe);
  probe.style.color = "var(--background)";
  tokens.bg = parseColor(getComputedStyle(probe).color);
  probe.style.color = "var(--card)";
  tokens.card = parseColor(getComputedStyle(probe).color);
  probe.remove();

  const resolveSurface = (card) => {
    const ccs = getComputedStyle(card);
    const bgImage = ccs.backgroundImage || "";
    const rawCard = ccs.getPropertyValue("--card").trim();
    const stopMatch =
      /^linear-gradient\(\s*((?:rgba?|oklab|oklch)\([^)]*\)|#[0-9a-f]{3,8})/i.exec(bgImage);
    const stopRaw = stopMatch ? stopMatch[1] : null;
    const stopColor = stopRaw ? parseColor(stopRaw) : null;
    if (stopColor && tokens.bg) {
      const surface = composite(stopColor, tokens.bg);
      return {
        surface,
        lum: luminance(surface),
        source: `background-image stop "${stopRaw}" over --background ${rgbStr(tokens.bg)}`,
        rawCard,
        bgImage,
      };
    }
    if (tokens.card) {
      return {
        surface: tokens.card,
        lum: luminance(tokens.card),
        source: "--card token",
        rawCard,
        bgImage,
      };
    }
    return { surface: null, lum: null, source: "unresolved", rawCard, bgImage };
  };

  const surfaces = cards.map(resolveSurface);
  const primary = surfaces[0] ?? { surface: null, lum: null, source: "no card", rawCard: "", bgImage: "" };

  const measureText = (sel) => {
    const els = Array.from(grid.querySelectorAll(sel));
    const results = els.map((el) => {
      const raw = getComputedStyle(el).color;
      const parsed = parseColor(raw);
      const card = el.closest(".magic-bento__card");
      const idx = card ? cards.indexOf(card) : 0;
      const surface = (surfaces[idx] ?? primary).surface;
      if (!parsed || !surface) return { raw, ratio: null };
      const fg = parsed.a < 1 ? composite(parsed, surface) : parsed;
      return { raw, ratio: contrast(fg, surface) };
    });
    const nums = results
      .map((r) => r.ratio)
      .filter((v) => typeof v === "number" && Number.isFinite(v));
    return {
      count: els.length,
      rawSample: results[0]?.raw ?? null,
      min: nums.length ? Math.min(...nums) : null,
      computed: nums.length,
    };
  };

  return {
    missing: null,
    htmlClass: document.documentElement.className,
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    cellCount: cells.length,
    cardCount: cards.length,
    template,
    columnCount,
    cells: cellInfo.map((c) => ({
      w: Number(c.w.toFixed(1)),
      h: Number(c.h.toFixed(1)),
      opacity: Number(c.opacity.toFixed(3)),
      visible: c.visible,
    })),
    overlaps,
    titles,
    labels,
    descriptions,
    captionFound: Boolean(caption),
    captionVisible,
    bannedHits,
    bentoDollar,
    bentoPercent,
    bentoText: bentoText.replace(/\s+/g, " ").trim().slice(0, 160),
    ink: cs.getPropertyValue("--mb-ink").trim(),
    cardTokenRaw: primary.rawCard,
    cardToken: rgbStr(tokens.card),
    surface: rgbStr(primary.surface),
    surfaceRgb: primary.surface
      ? { r: primary.surface.r, g: primary.surface.g, b: primary.surface.b }
      : null,
    surfaceLum: primary.lum,
    surfaceSource: primary.source,
    gradient: primary.bgImage.slice(0, 160),
    contrast: {
      label: measureText(".magic-bento__label"),
      description: measureText(".magic-bento__description"),
      figureNote: measureText(".magic-bento__figure-note"),
    },
    roleButtons: grid.querySelectorAll('[role="button"]').length,
    tabindexCount: grid.querySelectorAll("[tabindex]").length,
  };
}

/** Waits for cells and the Reveal wrapper to settle after scrolling. */
async function settleToolkit(page, timeoutMs = 4000) {
  await page.evaluate(() => {
    document
      .querySelector('section[aria-labelledby="toolkit-heading"] .magic-bento')
      ?.scrollIntoView({ block: "center", inline: "nearest" });
  });
  const start = Date.now();
  let state = { count: 0, ops: [], revealSettled: false, timedOut: true };
  while (Date.now() - start < timeoutMs) {
    state = await page.evaluate(() => {
      const section = document.querySelector('section[aria-labelledby="toolkit-heading"]');
      const grid = section?.querySelector(".magic-bento");
      const cells = grid ? Array.from(grid.querySelectorAll(".magic-bento__cell")) : [];
      const ops = cells.map((c) => Number(getComputedStyle(c).opacity));
      const wrappers = section
        ? Array.from(section.querySelectorAll("[data-animated-content]")).filter((el) => {
            const rect = el.getBoundingClientRect();
            return rect.bottom > 0 && rect.top < window.innerHeight;
          })
        : [];
      let revealSettled = wrappers.every((el) => {
        const rs = getComputedStyle(el);
        const t = rs.transform;
        const identity = t === "none" || t === "matrix(1, 0, 0, 1, 0, 0)";
        const filterOk = rs.filter === "none" || rs.filter === "";
        return (
          el.style.opacity === "" &&
          el.style.filter === "" &&
          Number(rs.opacity) >= 0.999 &&
          identity &&
          filterOk
        );
      });
      return { count: cells.length, ops, revealSettled, timedOut: false };
    });
    if (state.count === 4 && state.ops.every((o) => o >= 0.999) && state.revealSettled) {
      state.timedOut = false;
      break;
    }
    state.timedOut = true;
    await page.waitForTimeout(80);
  }
  await page.waitForTimeout(180);
  return { ...state, elapsedMs: Date.now() - start };
}

/** Snapshot of the first card's interactive state and inline --mb-* props. */
function cardSnapshotProbe() {
  const grid = document.querySelector(
    'section[aria-labelledby="toolkit-heading"] .magic-bento',
  );
  const cell = grid?.querySelector(".magic-bento__cell");
  const card = cell?.querySelector(".magic-bento__card");
  if (!cell || !card) return { missing: true };
  const readProps = (el) => {
    const out = {};
    const s = el.style;
    for (let i = 0; i < s.length; i += 1) {
      const name = s[i];
      if (name.startsWith("--mb-")) out[name] = s.getPropertyValue(name).trim();
    }
    return out;
  };
  return {
    missing: false,
    active: card.hasAttribute("data-active"),
    cardStyle: card.getAttribute("style") || "",
    cellStyle: cell.getAttribute("style") || "",
    cardProps: readProps(card),
    cellProps: readProps(cell),
    cardTransform: getComputedStyle(card).transform,
    cardRotate: getComputedStyle(card).rotate,
    cellTransform: getComputedStyle(cell).transform,
    cellRotate: getComputedStyle(cell).rotate,
    cellOpacities: Array.from(grid.querySelectorAll(".magic-bento__cell")).map((c) =>
      Number(Number(getComputedStyle(c).opacity).toFixed(3)),
    ),
  };
}

function reducedSnapshotProbe() {
  const section = document.querySelector('section[aria-labelledby="toolkit-heading"]');
  const grid = section?.querySelector(".magic-bento");
  if (!grid) return { missing: true };
  const cells = Array.from(grid.querySelectorAll(".magic-bento__cell"));
  const card = cells[0]?.querySelector(".magic-bento__card");
  const readProps = (el) => {
    const out = {};
    const s = el.style;
    for (let i = 0; i < s.length; i += 1) {
      const name = s[i];
      if (name.startsWith("--mb-")) out[name] = s.getPropertyValue(name).trim();
    }
    return out;
  };
  return {
    missing: false,
    motion: grid.hasAttribute("data-motion"),
    intro: grid.hasAttribute("data-intro"),
    cellCount: cells.length,
    cellOpacities: cells.map((c) => Number(Number(getComputedStyle(c).opacity).toFixed(3))),
    cellStyles: cells.map((c) => c.style.cssText),
    cellTransforms: cells.map(
      (c) => `${getComputedStyle(c).transform}|${getComputedStyle(c).rotate}`,
    ),
    cardStyle: card ? card.style.cssText : null,
    cardProps: card ? readProps(card) : null,
    cellProps: cells.map(readProps),
    cardTransform: card ? `${getComputedStyle(card).transform}|${getComputedStyle(card).rotate}` : null,
    active: card ? card.hasAttribute("data-active") : false,
    hasMbx: cells.some((c) => c.style.getPropertyValue("--mb-x") !== "" || c.style.getPropertyValue("--mb-y") !== "") ||
      (card ? card.style.getPropertyValue("--mb-x") !== "" || card.style.getPropertyValue("--mb-y") !== "" : false),
  };
}

function noJsProbe() {
  const section = document.querySelector('section[aria-labelledby="toolkit-heading"]');
  if (!section) return { missing: "section" };
  const grid = section.querySelector(".magic-bento");
  if (!grid) return { missing: "grid" };
  const cells = Array.from(grid.querySelectorAll(".magic-bento__cell"));
  const cards = Array.from(grid.querySelectorAll(".magic-bento__card"));
  const texts = (sel) =>
    Array.from(grid.querySelectorAll(sel)).map((n) => (n.textContent || "").trim());
  return {
    missing: null,
    cellCount: cells.length,
    cardCount: cards.length,
    intro: grid.hasAttribute("data-intro"),
    motion: grid.hasAttribute("data-motion"),
    cellOpacity: cells.map((c) => Number(Number(getComputedStyle(c).opacity).toFixed(3))),
    cellHeight: cells.map((c) => Number(c.getBoundingClientRect().height.toFixed(1))),
    cardOpacity: cards.map((c) => Number(Number(getComputedStyle(c).opacity).toFixed(3))),
    titles: texts(".magic-bento__title"),
    labels: texts(".magic-bento__label"),
    descriptions: texts(".magic-bento__description"),
    caption: Array.from(section.querySelectorAll("p")).some(
      (p) => (p.textContent || "").trim() === "Illustrative artwork · not live data",
    ),
    template: getComputedStyle(grid).gridTemplateColumns,
  };
}

/* -------------------------------------------------------------------------- */
/* Checks                                                                     */
/* -------------------------------------------------------------------------- */

const themeSurfaces = {};

async function runLayoutCheck(theme, width) {
  const group = `layout ${theme} ${width}`;
  const { context, page } = await openPage(
    { viewport: { width, height: 900 } },
    [themeInit(theme)],
    group,
  );
  try {
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
    const settled = await settleToolkit(page);
    const m = await page.evaluate(collectLayoutProbe);

    if (m.missing) {
      record(group, "toolkit section + grid present", false, `missing=${m.missing}`);
      return;
    }

    const expectedCols = width === 1280 ? 4 : width === 768 ? 2 : 1;

    record(
      group,
      "no horizontal overflow",
      m.overflow <= 0,
      `scrollWidth-innerWidth=${m.overflow}px (doc=${m.overflow}); width=${width}`,
    );
    record(
      group,
      "4 cells, all visible (opacity 1, h > 100)",
      m.cellCount === 4 && m.cells.every((c) => c.visible),
      `cells=${m.cellCount} opacity=[${m.cells.map((c) => c.opacity).join(", ")}] heights=[${m.cells
        .map((c) => c.h)
        .join(", ")}] widths=[${m.cells.map((c) => c.w).join(", ")}] settled=${!settled.timedOut} in ${settled.elapsedMs}ms`,
    );
    record(
      group,
      "grid columns match width",
      m.columnCount === expectedCols,
      `expected=${expectedCols} measured=${m.columnCount} template="${m.template}"`,
    );
    record(
      group,
      "cells do not overlap",
      m.overlaps.length === 0,
      `overlaps=${m.overlaps.length}${m.overlaps.length ? ` [${m.overlaps.join(", ")}]` : ""}`,
    );
    const titlesOk =
      m.titles.length === 4 && EXPECTED_TITLES.every((t, i) => m.titles[i] === t);
    const labelsOk =
      m.labels.length === 4 && EXPECTED_LABELS.every((t, i) => m.labels[i] === t);
    const detailsOk =
      m.descriptions.length === 4 &&
      EXPECTED_DETAILS.every((d, i) => m.descriptions[i]?.includes(d));
    record(
      group,
      "card copy (titles/labels/descriptions + caption)",
      titlesOk && labelsOk && detailsOk && m.captionVisible,
      `titles=[${m.titles.join(", ")}] labels=[${m.labels.join(", ")}] descriptions=[${m.descriptions
        .map((d) => JSON.stringify(d))
        .join(", ")}] captionVisible=${m.captionVisible} captionFound=${m.captionFound}`,
    );
    record(
      group,
      "honesty scan (section + bento)",
      m.bannedHits.length === 0 && !m.bentoDollar && !m.bentoPercent,
      `bannedHits=[${m.bannedHits.join(", ")}] bentoHas$=${m.bentoDollar} bentoHas%=${
        m.bentoPercent
      } bentoText="${m.bentoText}"`,
    );
    record(
      group,
      "theme applied on <html>",
      m.htmlClass.split(/\s+/).includes(theme),
      `html.class="${m.htmlClass.trim()}"`,
    );

    const lum = m.surfaceLum;
    const surfaceOk =
      typeof lum === "number" && (theme === "light" ? lum > 0.5 : lum < 0.3);
    record(
      group,
      `surface is ${theme === "light" ? "light (lum > 0.5)" : "dark (lum < 0.3)"}`,
      surfaceOk,
      `surface=${m.surface} lum=${fmtNum(lum, 3)} source=${m.surfaceSource}; --card=${m.cardTokenRaw} (${m.cardToken}) --mb-ink=${m.ink}; gradient="${m.gradient}"`,
    );

    if (width === 1280) {
      themeSurfaces[theme] = { rgb: m.surfaceRgb, lum, surface: m.surface };
    }

    const cr = m.contrast;
    const allContrastOk = ["label", "description", "figureNote"].every(
      (k) => cr[k].count > 0 && typeof cr[k].min === "number" && cr[k].min >= 4.5,
    );
    record(
      group,
      "contrast AA >= 4.5:1 (label, description, figure-note)",
      allContrastOk,
      `label=${fmtNum(cr.label.min)} (n=${cr.label.count}, ${cr.label.rawSample}) description=${fmtNum(
        cr.description.min,
      )} (n=${cr.description.count}, ${cr.description.rawSample}) figure-note=${fmtNum(
        cr.figureNote.min,
      )} (n=${cr.figureNote.count}, ${cr.figureNote.rawSample}) vs surface ${m.surface}`,
    );
    record(
      group,
      "no fake interactive elements in grid",
      m.roleButtons === 0 && m.tabindexCount === 0,
      `role=button:${m.roleButtons} [tabindex]:${m.tabindexCount} cards=${m.cardCount}`,
    );
  } catch (error) {
    record(group, "layout check completed", false, `exception: ${error.message}`);
  } finally {
    await context.close();
  }
}

async function runThemeCompare() {
  const light = themeSurfaces.light;
  const dark = themeSurfaces.dark;
  if (!light || !dark || !light.rgb || !dark.rgb) {
    record("themes", "light vs dark surfaces differ", false, "missing measured surfaces");
    return;
  }
  const dr = light.rgb.r - dark.rgb.r;
  const dg = light.rgb.g - dark.rgb.g;
  const db = light.rgb.b - dark.rgb.b;
  const distance = Math.sqrt(dr * dr + dg * dg + db * db);
  record(
    "themes",
    "light vs dark surfaces differ",
    distance > 20 && light.surface !== dark.surface,
    `light=${light.surface} (lum=${fmtNum(light.lum, 3)}) dark=${dark.surface} (lum=${fmtNum(
      dark.lum,
      3,
    )}) rgbDistance=${fmtNum(distance, 1)}`,
  );
}

async function runInteraction() {
  const group = "interaction 1280 dark";
  const { context, page } = await openPage(
    { viewport: { width: 1280, height: 900 } },
    [themeInit("dark")],
    "interaction",
  );
  try {
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
    const settled = await settleToolkit(page);
    // Let the cell stagger/spring transform settle fully after opacity reaches 1
    // (no extra scroll nudge, so cached rects must be invalidated on their own).
    await page.waitForTimeout(1200);
    const before = await page.evaluate(cardSnapshotProbe);
    const box = await page.locator(".magic-bento__cell .magic-bento__card").first().boundingBox();
    if (before.missing || !box) {
      record(group, "card present for hover", false, `missing=${before.missing} box=${JSON.stringify(box)}`);
      return;
    }
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    record(
      group,
      "grid settled before hover",
      !settled.timedOut && before.cellOpacities.every((o) => o >= 0.999),
      `cells opacity=[${before.cellOpacities.join(", ")}] settled=${!settled.timedOut} in ${settled.elapsedMs}ms cardBox=${box.width.toFixed(
        1,
      )}x${box.height.toFixed(1)} at (${box.x.toFixed(1)}, ${box.y.toFixed(1)})`,
    );
    record(
      group,
      "hover point inside viewport",
      cx > 0 && cy > 0 && cx < 1280 && cy < 900,
      `pointer=(${cx.toFixed(1)}, ${cy.toFixed(1)})`,
    );

    const errorsBefore = allErrors.length;
    await page.mouse.move(cx, cy);
    await page.waitForTimeout(450);
    let after = await page.evaluate(cardSnapshotProbe);
    if (!after.active) {
      const pollStart = Date.now();
      while (!after.active && Date.now() - pollStart < 600) {
        await page.waitForTimeout(40);
        after = await page.evaluate(cardSnapshotProbe);
      }
    }

    const changed = [];
    const keys = new Set([
      ...Object.keys(before.cardProps),
      ...Object.keys(after.cardProps),
      ...Object.keys(before.cellProps),
      ...Object.keys(after.cellProps),
    ]);
    for (const key of keys) {
      const b = before.cardProps[key] ?? before.cellProps[key];
      const a = after.cardProps[key] ?? after.cellProps[key];
      if (a !== undefined && b !== a) changed.push(`${key}: ${b ?? "(unset)"} -> ${a}`);
    }
    const xRaw = after.cardProps["--mb-x"] ?? after.cellProps["--mb-x"] ?? null;
    const yRaw = after.cardProps["--mb-y"] ?? after.cellProps["--mb-y"] ?? null;
    const xNum = xRaw !== null ? parseFloat(xRaw) : NaN;
    const yNum = yRaw !== null ? parseFloat(yRaw) : NaN;
    const xyPlausible =
      Number.isFinite(xNum) &&
      Number.isFinite(yNum) &&
      xNum >= -2 &&
      xNum <= box.width + 2 &&
      yNum >= -2 &&
      yNum <= box.height + 2;

    record(
      group,
      "hover sets data-active on card",
      after.active === true,
      `data-active=${after.active} before=${before.active}`,
    );
    record(
      group,
      "hover writes inline --mb-x / --mb-y",
      xRaw !== null && yRaw !== null && xyPlausible && changed.length > 0,
      `--mb-x=${xRaw ?? "(unset)"} --mb-y=${yRaw ?? "(unset)"} (before: --mb-x=${before.cardProps["--mb-x"] ?? "(unset)"} --mb-y=${
        before.cardProps["--mb-y"] ?? "(unset)"
      }) cardWidth=${box.width.toFixed(1)} cardHeight=${box.height.toFixed(1)} plausible=${xyPlausible} changedProps=${changed.length} [${changed.slice(0, 6).join("; ")}]`,
    );

    const centerX = box.width / 2;
    const centerY = box.height / 2;
    const dx = xNum - centerX;
    const dy = yNum - centerY;
    const hotspotAligned =
      Number.isFinite(xNum) && Number.isFinite(yNum) && Math.abs(dx) <= 6 && Math.abs(dy) <= 6;
    record(
      group,
      "hover hotspot --mb-x/--mb-y matches card center (±6px)",
      hotspotAligned,
      `--mb-x=${Number.isFinite(xNum) ? fmtNum(xNum, 1) : xRaw ?? "(unset)"} vs centerX=${fmtNum(centerX, 1)} (Δ=${Number.isFinite(dx) ? fmtNum(dx, 1) : "n/a"}px) --mb-y=${
        Number.isFinite(yNum) ? fmtNum(yNum, 1) : yRaw ?? "(unset)"
      } vs centerY=${fmtNum(centerY, 1)} (Δ=${Number.isFinite(dy) ? fmtNum(dy, 1) : "n/a"}px) tol=±6px pointer=(${fmtNum(cx, 1)}, ${fmtNum(
        cy,
        1,
      )}) cardBox=${fmtNum(box.width, 1)}x${fmtNum(box.height, 1)} at (${fmtNum(box.x, 1)}, ${fmtNum(box.y, 1)}) data-active=${after.active}`,
    );

    await page.mouse.click(cx, cy);
    await page.waitForTimeout(320);
    const urlAfter = page.url();
    const clickErrors = allErrors.slice(errorsBefore);
    record(
      group,
      "click does not navigate away",
      urlAfter === `${baseUrl}/`,
      `url="${urlAfter}" expected="${baseUrl}/"`,
    );
    record(
      group,
      "no page/console errors during hover + click",
      clickErrors.length === 0,
      clickErrors.length ? clickErrors.slice(0, 4).join(" || ") : "0 errors",
    );
  } catch (error) {
    record(group, "interaction check completed", false, `exception: ${error.message}`);
  } finally {
    await context.close();
  }
}

async function runReducedMotion() {
  const group = "reduced-motion 1280 dark";
  const { context, page } = await openPage(
    { viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" },
    [themeInit("dark")],
    "reduced-motion",
  );
  try {
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
    await page.evaluate(() => {
      document
        .querySelector('section[aria-labelledby="toolkit-heading"] .magic-bento')
        ?.scrollIntoView({ block: "center", inline: "nearest" });
    });
    await page.waitForTimeout(250);
    const before = await page.evaluate(reducedSnapshotProbe);
    if (before.missing) {
      record(group, "grid present", false, "missing");
      return;
    }
    record(
      group,
      "no data-motion / data-intro on .magic-bento",
      before.motion === false && before.intro === false,
      `data-motion=${before.motion} data-intro=${before.intro}`,
    );
    record(
      group,
      "all 4 cells opacity 1 immediately",
      before.cellCount === 4 && before.cellOpacities.every((o) => o >= 0.999),
      `cells=${before.cellCount} opacity=[${before.cellOpacities.join(", ")}]`,
    );

    const box = await page.locator(".magic-bento__cell .magic-bento__card").first().boundingBox();
    const cx = box ? box.x + box.width / 2 : 0;
    const cy = box ? box.y + box.height / 2 : 0;
    await page.mouse.move(cx, cy);
    await page.waitForTimeout(420);
    const after = await page.evaluate(reducedSnapshotProbe);

    const propsEqual =
      JSON.stringify(before.cardProps) === JSON.stringify(after.cardProps) &&
      JSON.stringify(before.cellProps) === JSON.stringify(after.cellProps);
    const stylesEqual =
      before.cardStyle === after.cardStyle &&
      JSON.stringify(before.cellStyles) === JSON.stringify(after.cellStyles);
    const transformsEqual =
      before.cardTransform === after.cardTransform &&
      JSON.stringify(before.cellTransforms) === JSON.stringify(after.cellTransforms);

    record(
      group,
      "hover sets no data-active (pointer loop frozen)",
      after.active === false && before.active === false,
      `data-active after hover=${after.active}`,
    );
    record(
      group,
      "hover writes no --mb-x/--mb-y or other inline props",
      !after.hasMbx && propsEqual && stylesEqual,
      `hasMbx=${after.hasMbx} cardStyle="${after.cardStyle}" cellStyle0="${after.cellStyles[0]}" propsEqual=${propsEqual} stylesEqual=${stylesEqual}`,
    );
    record(
      group,
      "no cell/card transform or rotate change after hover",
      transformsEqual,
      `cellTransform="${after.cellTransforms[0]}" cardTransform="${after.cardTransform}" unchanged=${transformsEqual}`,
    );
  } catch (error) {
    record(group, "reduced-motion check completed", false, `exception: ${error.message}`);
  } finally {
    await context.close();
  }
}

async function runNoJs() {
  const group = "no-js 1280";
  const { context, page } = await openPage(
    { javaScriptEnabled: false, viewport: { width: 1280, height: 900 } },
    [],
    "no-js",
  );
  try {
    await page.goto(`${baseUrl}/`, { waitUntil: "load" });
    const method = "page.evaluate on JS-disabled page";
    let res = null;
    let evalError = null;
    let locatorCount = null;
    try {
      locatorCount = await page.locator(".magic-bento__cell").count();
    } catch {
      locatorCount = null;
    }
    try {
      res = await page.evaluate(noJsProbe);
    } catch (error) {
      evalError = error.message.split("\n")[0];
    }

    // Raw server HTML via fetch (independent of the browser page).
    const response = await fetch(`${baseUrl}/`);
    const htmlFromFetch = await response.text();
    const tags = htmlFromFetch.match(/<[^>]*\bclass="magic-bento(?:\s[^"]*)?"[^>]*>/g) ?? [];
    const gridTag = tags[0] ?? "";
    const hasIntro = /\bdata-intro\b/.test(gridTag);
    const hasMotion = /\bdata-motion\b/.test(gridTag);
    const htmlCellCount = (htmlFromFetch.match(/class="magic-bento__cell"/g) ?? []).length;
    const htmlTitles = Array.from(
      htmlFromFetch.matchAll(/class="magic-bento__title"[^>]*>([^<]*)</g),
      (m) => m[1].trim(),
    );
    const htmlLabels = Array.from(
      htmlFromFetch.matchAll(/class="magic-bento__label"[^>]*>([^<]*)</g),
      (m) => m[1].trim(),
    );
    const htmlDescriptions = Array.from(
      htmlFromFetch.matchAll(/class="magic-bento__description"[^>]*>([^<]*)</g),
      (m) => m[1].replace(/&amp;/g, "&").trim(),
    );
    const tokens = ["SQL", "Excel", "Python", "PostgreSQL", "Illustrative artwork"];
    const missingTokens = tokens.filter((t) => !htmlFromFetch.includes(t));
    const dirtyTags = tags.filter((t) => /\bdata-intro\b|\bdata-motion\b/.test(t));
    const htmlCopyOk =
      htmlTitles.length === 4 &&
      EXPECTED_TITLES.every((t, i) => htmlTitles[i] === t) &&
      htmlLabels.length === 4 &&
      EXPECTED_LABELS.every((t, i) => htmlLabels[i] === t) &&
      htmlDescriptions.length === 4 &&
      EXPECTED_DETAILS.every((d, i) => htmlDescriptions[i]?.includes(d)) &&
      htmlFromFetch.includes(CAPTION);

    let methodNote;
    if (res && !res.missing) {
      const copyOk =
        res.titles.length === 4 &&
        EXPECTED_TITLES.every((t, i) => res.titles[i] === t) &&
        res.labels.length === 4 &&
        EXPECTED_LABELS.every((t, i) => res.labels[i] === t) &&
        res.descriptions.length === 4 &&
        EXPECTED_DETAILS.every((d, i) => res.descriptions[i]?.includes(d)) &&
        res.caption;
      methodNote = `${method} + locator count=${locatorCount}`;
      record(
        group,
        "4 cells with opacity 1, no data-intro/data-motion",
        res.cellCount === 4 &&
          res.cardCount === 4 &&
          res.cellOpacity.every((o) => o >= 0.999) &&
          res.cardOpacity.every((o) => o >= 0.999) &&
          !res.intro &&
          !res.motion,
        `method="${method}" locatorCount=${locatorCount} cells=${res.cellCount} cards=${res.cardCount} cellOpacity=[${res.cellOpacity.join(
          ", ",
        )}] cardOpacity=[${res.cardOpacity.join(", ")}] heights=[${res.cellHeight.join(
          ", ",
        )}] data-intro=${res.intro} data-motion=${res.motion}`,
      );
      record(
        group,
        "copy + caption in page DOM",
        copyOk,
        `titles=[${res.titles.join(", ")}] labels=[${res.labels.join(", ")}] descriptions=[${res.descriptions.join(
          " | ",
        )}] caption=${res.caption}`,
      );
    } else {
      // JS evaluation unavailable in this browser: fall back to raw HTML.
      methodNote = `page.evaluate failed ("${evalError ?? "missing toolkit"}"); used fetch raw HTML`;
      record(
        group,
        "4 cells present, no data-intro/data-motion (raw HTML fallback)",
        htmlCellCount === 4 && !hasIntro && !hasMotion && dirtyTags.length === 0,
        `method="fetch raw HTML" evaluateError="${evalError}" cells=${htmlCellCount} data-intro=${hasIntro} data-motion=${hasMotion} (CSS hides cells only under [data-intro], so opacity is 1)`,
      );
      record(
        group,
        "copy + caption in raw HTML (fallback)",
        htmlCopyOk,
        `titles=[${htmlTitles.join(", ")}] labels=[${htmlLabels.join(", ")}] descriptions=[${htmlDescriptions.join(
          " | ",
        )}] caption=${htmlFromFetch.includes(CAPTION)}`,
      );
    }

    record(
      group,
      "raw HTML magic-bento tag has no data-intro/data-motion",
      tags.length >= 1 && dirtyTags.length === 0 && !hasIntro && !hasMotion,
      `tags=${tags.length} gridTag="${gridTag.slice(0, 150)}" data-intro=${hasIntro} data-motion=${hasMotion}`,
    );
    record(
      group,
      "raw HTML has 4 cells + SQL/Excel/Python/PostgreSQL/Illustrative artwork",
      htmlCellCount === 4 && missingTokens.length === 0,
      `method="fetch('${baseUrl}/') raw HTML" cells=${htmlCellCount} missingTokens=[${missingTokens.join(
        ", ",
      )}] htmlBytes=${htmlFromFetch.length}`,
    );
    record(group, "no-JS method note", true, methodNote);
  } catch (error) {
    record(group, "no-js check completed", false, `exception: ${error.message}`);
  } finally {
    await context.close();
  }
}

async function runKeyboard() {
  const group = "keyboard 1280 light";
  const { context, page } = await openPage(
    { viewport: { width: 1280, height: 900 } },
    [themeInit("light")],
    "keyboard",
  );
  try {
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
    const counts = await page.evaluate(() => {
      const grid = document.querySelector(".magic-bento");
      if (!grid) return null;
      const selectors = ["a", "button", "[tabindex]", "input", "select", "textarea"];
      const out = {};
      for (const sel of selectors) out[sel] = grid.querySelectorAll(sel).length;
      out.roleButton = grid.querySelectorAll('[role="button"]').length;
      return out;
    });
    if (!counts) {
      record(group, "grid present", false, "missing");
      return;
    }
    const totalFocusable = Object.values(counts).reduce((a, b) => a + b, 0);
    record(
      group,
      "zero focusable elements inside .magic-bento",
      totalFocusable === 0,
      `a=${counts.a} button=${counts.button} [tabindex]=${counts["[tabindex]"]} input=${counts.input} select=${counts.select} textarea=${counts.textarea} role=button=${counts.roleButton}`,
    );

    const headingFocused = await page.evaluate(() => {
      const h = document.getElementById("toolkit-heading");
      if (!h) return false;
      h.setAttribute("tabindex", "-1");
      h.focus();
      return document.activeElement === h;
    });
    const stops = [];
    for (let i = 0; i < 6; i += 1) {
      await page.keyboard.press("Tab");
      stops.push(
        await page.evaluate(() => {
          const a = document.activeElement;
          if (!a) return { desc: "null", inGrid: false };
          const text = (a.innerText || a.getAttribute("aria-label") || a.getAttribute("href") || "")
            .trim()
            .replace(/\s+/g, " ")
            .slice(0, 32);
          return {
            desc: `${a.tagName}${a.id ? `#${a.id}` : ""}${text ? `:${text}` : ""}`,
            inGrid: Boolean(a.closest(".magic-bento")),
          };
        }),
      );
    }
    await page.evaluate(() => {
      document.getElementById("toolkit-heading")?.removeAttribute("tabindex");
    });

    const anyInGrid = stops.some((s) => s.inGrid);
    const unique = new Set(stops.map((s) => s.desc));
    const reachedNext = stops.some((s) => /Full skills inventory/i.test(s.desc));
    record(
      group,
      "Tab from section heading skips grid (no trap)",
      headingFocused && !anyInGrid && unique.size >= 2 && reachedNext,
      `headingFocused=${headingFocused} inGrid=${anyInGrid} uniqueStops=${unique.size} reachedFullInventoryLink=${reachedNext} stops=[${stops
        .map((s) => s.desc)
        .join(" -> ")}]`,
    );
  } catch (error) {
    record(group, "keyboard check completed", false, `exception: ${error.message}`);
  } finally {
    await context.close();
  }
}

async function runCls(theme, width) {
  const group = `cls ${theme} ${width}`;
  const clsInit = () => {
    window.__clsTotal = 0;
    window.__clsEntries = [];
    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            window.__clsTotal += entry.value;
            window.__clsEntries.push({
              value: Number(entry.value.toFixed(5)),
              t: Math.round(entry.startTime),
            });
          }
        }
      }).observe({ type: "layout-shift", buffered: true });
    } catch {
      /* layout-shift unsupported */
    }
  };
  const { context, page } = await openPage(
    { viewport: { width, height: 900 } },
    [clsInit, themeInit(theme)],
    group,
  );
  try {
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
    await page.waitForTimeout(300);
    const loadCls = await page.evaluate(() => {
      const value = window.__clsTotal || 0;
      window.__clsTotal = 0;
      window.__clsEntries = [];
      return value;
    });
    await page.evaluate(async () => {
      const grid = document.querySelector(
        'section[aria-labelledby="toolkit-heading"] .magic-bento',
      );
      const targetY = grid
        ? Math.max(0, grid.getBoundingClientRect().top + window.scrollY - 120)
        : 1200;
      const total = 1500;
      const start = performance.now();
      await new Promise((resolve) => {
        const step = (now) => {
          const t = Math.min(1, (now - start) / total);
          const y = t <= 0.5 ? targetY * (t / 0.5) : targetY * (1 - (t - 0.5) / 0.5);
          window.scrollTo(0, y);
          if (t < 1) requestAnimationFrame(step);
          else resolve();
        };
        requestAnimationFrame(step);
      });
      await new Promise((resolve) => setTimeout(resolve, 350));
    });
    const after = await page.evaluate(() => ({
      scrollCls: window.__clsTotal || 0,
      entries: (window.__clsEntries || []).slice(0, 6),
    }));
    const totalCls = loadCls + after.scrollCls;
    record(
      group,
      "total CLS < 0.1 (load + scroll to toolkit and back)",
      totalCls < 0.1,
      `total=${totalCls.toFixed(5)} (load=${loadCls.toFixed(5)}, scroll=${after.scrollCls.toFixed(
        5,
      )}) scrollEntries=${JSON.stringify(after.entries)}`,
    );
  } catch (error) {
    record(group, "CLS check completed", false, `exception: ${error.message}`);
  } finally {
    await context.close();
  }
}

/** Counts top-level track tokens in a computed grid-template-columns value. */
function countTracks(template) {
  const text = String(template || "").trim();
  if (!text || text === "none") return 0;
  let depth = 0;
  let count = 0;
  let inToken = false;
  for (const ch of text) {
    if (ch === "(") depth += 1;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    if (depth === 0 && /\s/.test(ch)) {
      inToken = false;
    } else if (!inToken) {
      inToken = true;
      count += 1;
    }
  }
  return count;
}

async function runNoJsLayout(width) {
  const group = `no-js layout ${width}`;
  const { context, page } = await openPage(
    { javaScriptEnabled: false, viewport: { width, height: 900 } },
    [],
    group,
  );
  try {
    await page.goto(`${baseUrl}/`, { waitUntil: "load" });
    const probe = await page.evaluate(() => {
      const section = document.querySelector('section[aria-labelledby="toolkit-heading"]');
      const grid = section?.querySelector(".magic-bento");
      if (!grid) return { missing: section ? "grid" : "section" };
      const cells = Array.from(grid.querySelectorAll(".magic-bento__cell"));
      const cs = getComputedStyle(grid);
      return {
        missing: null,
        template: cs.gridTemplateColumns,
        cellCount: cells.length,
        cellWidths: cells.map((c) => Number(c.getBoundingClientRect().width.toFixed(1))),
        cellOpacities: cells.map((c) => Number(Number(getComputedStyle(c).opacity).toFixed(3))),
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        gridHasInlineCols: /grid-template-columns/i.test(grid.getAttribute("style") || ""),
      };
    });
    if (probe.missing) {
      record(group, "toolkit section + grid present (no-JS)", false, `missing=${probe.missing}`);
      return;
    }
    const expectedTracks = width >= 820 ? 4 : width >= 452 ? 2 : 1;
    const tracks = countTracks(probe.template);

    record(
      group,
      `grid-template-columns has ${expectedTracks} track(s) (no-JS)`,
      probe.cellCount === 4 && tracks === expectedTracks,
      `expected=${expectedTracks} measured=${tracks} template="${probe.template}" cells=${probe.cellCount} widths=[${probe.cellWidths.join(
        ", ",
      )}] opacity=[${probe.cellOpacities.join(", ")}] inlineCols=${probe.gridHasInlineCols}`,
    );
    if (width === 375) {
      const widthsOk =
        probe.cellWidths.length === 4 && probe.cellWidths.every((w) => w > 150);
      record(
        group,
        "each cell width > 150px (no-JS, 375)",
        widthsOk,
        `min=${probe.cellWidths.length ? Math.min(...probe.cellWidths) : "n/a"} widths=[${probe.cellWidths.join(
          ", ",
        )}]`,
      );
    }
    record(
      group,
      "no horizontal overflow (no-JS)",
      probe.overflow <= 0,
      `scrollWidth-innerWidth=${probe.overflow}px (doc=${probe.scrollWidth}, innerWidth=${probe.innerWidth}); width=${width}`,
    );
  } catch (error) {
    record(group, "no-JS layout check completed", false, `exception: ${error.message}`);
  } finally {
    await context.close();
  }
}

/* -------------------------------------------------------------------------- */
/* Main                                                                       */
/* -------------------------------------------------------------------------- */

function printTable() {
  const wResult = "RESULT".length;
  const wGroup = Math.max("GROUP".length, ...rows.map((r) => r.group.length));
  const wName = Math.max("CHECK".length, ...rows.map((r) => r.name.length));
  console.log("");
  console.log(
    `${"RESULT".padEnd(wResult)} | ${"GROUP".padEnd(wGroup)} | ${"CHECK".padEnd(wName)} | MEASURED`,
  );
  console.log(`${"-".repeat(wResult)}-+-${"-".repeat(wGroup)}-+-${"-".repeat(wName)}-+-${"-".repeat(40)}`);
  for (const r of rows) {
    console.log(
      `${(r.pass ? "PASS" : "FAIL").padEnd(wResult)} | ${r.group.padEnd(wGroup)} | ${r.name.padEnd(
        wName,
      )} | ${r.measured}`,
    );
  }
  const failed = rows.filter((r) => !r.pass);
  console.log("");
  console.log(
    `Summary: ${rows.length - failed.length}/${rows.length} checks passed, ${failed.length} failed.`,
  );
  if (failed.length) {
    console.log("Failed checks:");
    for (const r of failed) console.log(`  - [${r.group}] ${r.name}: ${r.measured}`);
  }
  return failed.length;
}

try {
  await waitForServer();
  browser = await chromium.launch();

  for (const theme of ["light", "dark"]) {
    for (const width of [375, 768, 1280]) {
      await runLayoutCheck(theme, width);
    }
  }
  await runThemeCompare();
  await runInteraction();
  await runReducedMotion();
  await runNoJs();
  for (const width of [375, 768, 1280]) {
    await runNoJsLayout(width);
  }
  await runKeyboard();
  await runCls("light", 1280);
  await runCls("dark", 768);

  record(
    "errors",
    "no pageerror / console.error across all browser runs (ignoring local /_vercel/insights 404)",
    allErrors.length === 0,
    allErrors.length ? `${allErrors.length} errors: ${allErrors.slice(0, 6).join(" || ")}` : "0 errors",
  );
} catch (error) {
  record("fatal", "script run", false, error?.stack || String(error));
} finally {
  if (browser) await browser.close();
}

const failedCount = printTable();
process.exitCode = failedCount > 0 ? 1 : 0;
