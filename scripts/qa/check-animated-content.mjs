/**
 * QA: AnimatedContent scroll reveal across the portfolio.
 *
 * Checks the adapted React Bits AnimatedContent (Motion-based) on /, /about,
 * /projects, both project case studies, /blog and /experience: both themes at
 * 375/768/1280 plus 320 overflow, SSR/no-JS visibility (no hidden reveal
 * wrappers in raw HTML), below-fold arming only, scroll settle and inline-style
 * cleanup (including staggered list wrappers), re-arming and replay on
 * viewport re-entry from both directions, reduced motion both on load and live
 * preference change, focusin reveal without scrolling, CLS and console /
 * page errors.
 *
 * Usage (PowerShell):
 *   $env:QA_BASE_URL="http://localhost:3123"; node scripts/qa/check-animated-content.mjs
 */
import { chromium } from "@playwright/test";

const baseUrl = (process.env.QA_BASE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

const ROUTES = [
  { name: "home", path: "/", min: 3, rawText: "Selected projects" },
  { name: "about", path: "/about", min: 5, rawText: "A working toolkit" },
  { name: "projects", path: "/projects", min: 2 },
  { name: "fileflow", path: "/projects/fileflow", min: 5, rawText: "FileFlow" },
  { name: "n8n", path: "/projects/n8n-ai-career-platform", min: 9 },
  { name: "blog", path: "/blog", min: 2 },
  { name: "experience", path: "/experience", min: 2 },
];

const rows = [];
const errors = [];
let browser;

function record(group, name, pass, measured = "") {
  rows.push({ group, name, pass: Boolean(pass), measured: String(measured) });
}

function track(page, label) {
  page.on("pageerror", (err) => errors.push(label + " pageerror: " + err.message));
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    const loc = msg.location()?.url ?? "";
    if (loc.includes("/_vercel/insights") || text.includes("/_vercel/insights")) return;
    errors.push(label + " console: " + text + (loc ? " @ " + loc : ""));
  });
}

async function newContext({ width, height = 900, theme = "light", reducedMotion = "no-preference", js = true }) {
  const context = await browser.newContext({
    viewport: { width, height },
    reducedMotion,
    javaScriptEnabled: js,
  });
  await context.addInitScript((value) => {
    try {
      localStorage.setItem("theme", value);
    } catch {}
  }, theme);
  return context;
}

async function openPage({ width, height = 900, theme = "light", reducedMotion = "no-preference", js = true }, label) {
  const context = await newContext({ width, height, theme, reducedMotion, js });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  track(page, label);
  return { context, page };
}

async function loadPath(page, path, settleMs = 700) {
  await page.goto(baseUrl + path, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForSelector("[data-animated-content]", { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(settleMs);
}

async function waitForServer() {
  let last;
  for (let i = 0; i < 30; i += 1) {
    try {
      const res = await fetch(baseUrl + "/");
      if (res.ok) return;
      last = new Error("HTTP " + res.status);
    } catch (error) {
      last = error;
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  throw last;
}

function snapshotProbe() {
  const list = Array.from(document.querySelectorAll("[data-animated-content]"));
  return list.map((el) => {
    const cs = getComputedStyle(el);
    return {
      inlineOpacity: el.style.opacity,
      inlineTransform: el.style.transform,
      inlineFilter: el.style.filter,
      inlineWillChange: el.style.willChange,
      inlineMask: el.style.maskImage || "",
      inlineWebkitMask: el.style.webkitMaskImage || "",
      wipe: el.style.getPropertyValue("--ac-wipe"),
      opacity: Number(cs.opacity),
      transform: cs.transform,
      filter: cs.filter,
      top: Math.round(el.getBoundingClientRect().top),
      height: Math.round(el.getBoundingClientRect().height),
      vh: window.innerHeight,
      children: Array.from(el.children)
        .filter((child) => child instanceof HTMLElement)
        .map((child) => ({
          inlineOpacity: child.style.opacity,
          inlineTransform: child.style.transform,
          inlineFilter: child.style.filter,
          opacity: Number(getComputedStyle(child).opacity),
        })),
    };
  });
}

async function snapshot(page) {
  return page.evaluate(snapshotProbe);
}

function isIdentityTransform(value) {
  return value === "none" || value === "matrix(1, 0, 0, 1, 0, 0)";
}

function isArmed(entry) {
  return (
    entry.inlineOpacity === "0" ||
    entry.inlineFilter !== "" ||
    entry.inlineMask !== "" ||
    entry.children.some((child) => child.inlineOpacity === "0")
  );
}

function isElementClean(entry) {
  return (
    entry.inlineOpacity === "" &&
    entry.inlineTransform === "" &&
    entry.inlineFilter === "" &&
    entry.inlineWillChange === "" &&
    entry.inlineMask === "" &&
    entry.inlineWebkitMask === "" &&
    entry.wipe === "" &&
    entry.opacity >= 0.999 &&
    isIdentityTransform(entry.transform) &&
    (entry.filter === "none" || entry.filter === "")
  );
}

function isSettled(entry) {
  if (!isElementClean(entry)) return false;
  return entry.children.every(
    (child) =>
      child.inlineOpacity === "" &&
      child.inlineTransform === "" &&
      child.inlineFilter === "" &&
      child.opacity >= 0.999
  );
}

async function waitForSettled(page, index, timeoutMs = 12000) {
  const start = Date.now();
  let entry = null;
  while (Date.now() - start < timeoutMs) {
    const snap = await snapshot(page);
    entry = snap[index];
    if (entry && isSettled(entry)) return { settled: true, entry, elapsedMs: Date.now() - start };
    await page.waitForTimeout(80);
  }
  const snap = await snapshot(page);
  return { settled: false, entry: snap[index], elapsedMs: Date.now() - start };
}

function inEntryRoot(entry) {
  return entry.top < entry.vh * 0.9 && entry.top + entry.height > 0;
}

async function waitForVisibleSettled(page, timeoutMs = 12000) {
  const start = Date.now();
  let snap = [];
  while (Date.now() - start < timeoutMs) {
    snap = await snapshot(page);
    const visible = snap.filter(inEntryRoot);
    if (visible.every(isSettled)) {
      return {
        settled: true,
        visibleCount: visible.length,
        settledCount: visible.length,
        snap,
      };
    }
    await page.waitForTimeout(100);
  }
  const visible = snap.filter(inEntryRoot);
  const settledCount = visible.filter(isSettled).length;
  return {
    settled: settledCount === visible.length,
    visibleCount: visible.length,
    settledCount,
    snap,
  };
}

async function waitForArmedAt(page, index, where, timeoutMs = 8000) {
  const start = Date.now();
  let entry = null;
  while (Date.now() - start < timeoutMs) {
    const snap = await snapshot(page);
    entry = snap[index];
    const awayBelow = entry && entry.top >= entry.vh;
    const awayAbove = entry && entry.top + entry.height <= 0;
    const away = where === "below" ? awayBelow : awayAbove;
    if (entry && isArmed(entry) && away) return { ok: true, entry };
    await page.waitForTimeout(100);
  }
  const snap = await snapshot(page);
  return { ok: false, entry: snap[index] };
}

async function replayEntry(page, index) {
  await page.evaluate((i) => {
    const el = document.querySelectorAll("[data-animated-content]")[i];
    window.__qaReplay = { mutations: 0, sawOpacity: false, observer: null };
    if (!el) return;
    const observer = new MutationObserver(() => {
      window.__qaReplay.mutations += 1;
      if (el.style.opacity !== "" && el.style.opacity !== "0") {
        window.__qaReplay.sawOpacity = true;
      }
    });
    observer.observe(el, { attributes: true, attributeFilter: ["style"] });
    window.__qaReplay.observer = observer;
    el.scrollIntoView({ block: "center", inline: "nearest" });
  }, index);
  const settled = await waitForSettled(page, index, 12000);
  const probe = await page.evaluate(() => {
    const state = window.__qaReplay;
    state?.observer?.disconnect();
    return {
      mutations: state?.mutations ?? 0,
      sawOpacity: Boolean(state?.sawOpacity),
    };
  });
  return { settled: settled.settled, ...probe };
}

/* ------------------------------ raw HTML ------------------------------- */
async function runRawHtml() {
  for (const route of ROUTES.filter((item) => item.rawText)) {
    const res = await fetch(baseUrl + route.path);
    const html = await res.text();
    const tags = Array.from(html.matchAll(/<[a-z]+[^>]*data-animated-content[^>]*>/gi)).map((m) => m[0]);
    record("html", route.path + " 200", res.ok, "HTTP " + res.status);
    record("html", route.path + " wrapper tags", tags.length >= route.min, tags.length + " >= " + route.min);
    const hiddenTag = tags.find((tag) => /visibility\s*:\s*hidden|opacity\s*:\s*0(?![.\d])/i.test(tag));
    record("html", route.path + " wrappers visible in SSR", !hiddenTag, hiddenTag ?? "clean");
    record("html", route.path + " content text present", html.includes(route.rawText), route.rawText);
    record("html", route.path + " no edu-settle class", !/edu-settle/.test(html), "absent");
  }
}

/* --------------------------- no-JS visibility -------------------------- */
async function runNoJs() {
  for (const route of [
    { path: "/", min: 3 },
    { path: "/projects/fileflow", min: 5 },
    { path: "/projects/n8n-ai-career-platform", min: 9 },
  ]) {
    const { context, page } = await openPage({ width: 1280, js: false }, "nojs " + route.path);
    try {
      await loadPath(page, route.path, 300);
      const snap = await snapshot(page);
      const countOk = snap.length >= route.min;
      const allVisible = snap.every(
        (entry) =>
          entry.inlineOpacity === "" &&
          entry.inlineTransform === "" &&
          entry.inlineFilter === "" &&
          entry.opacity >= 0.999 &&
          isIdentityTransform(entry.transform) &&
          entry.children.every((child) => child.inlineOpacity === "" && child.opacity >= 0.999)
      );
      record("no-js", route.path + " wrappers rendered", countOk, snap.length + " >= " + route.min);
      record("no-js", route.path + " all wrappers visible without JS", allVisible, snap.length + " checked");
      await context.close();
    } catch (error) {
      record("no-js", route.path + " run", false, error.message);
      await context.close();
    }
  }
}

/* ------------------------------ reduced ------------------------------- */
async function runReducedMotion() {
  for (const route of [
    { path: "/", min: 3 },
    { path: "/projects/n8n-ai-career-platform", min: 9 },
  ]) {
    const { context, page } = await openPage(
      { width: 1280, reducedMotion: "reduce" },
      "reduced " + route.path
    );
    try {
      await loadPath(page, route.path, 500);
      const snap = await snapshot(page);
      const neverArmed = snap.every((entry) => !isArmed(entry));
      const finalState = snap.every(isSettled);
      record("reduced", route.path + " wrappers never armed", snap.length >= route.min && neverArmed, snap.length + " checked");
      record("reduced", route.path + " final state immediately", finalState, finalState ? "opacity 1, transform none" : "not settled");
      await context.close();
    } catch (error) {
      record("reduced", route.path + " run", false, error.message);
      await context.close();
    }
  }

  // Live preference change: armed wrappers disarm and clear styles immediately.
  const { context, page } = await openPage({ width: 1280 }, "reduced live");
  try {
    await loadPath(page, "/", 700);
    const before = await snapshot(page);
    const armedBefore = before.filter(isArmed).length;
    record("reduced", "live change starts with armed wrappers", armedBefore > 0, armedBefore);
    await page.emulateMedia({ reducedMotion: "reduce" });
    // Media-change events can trail the emulation call by over 200ms while
    // software rendering or prior contexts settle; wait for the cleared state
    // instead of racing a fixed delay.
    await page
      .waitForFunction(
        () => {
          const list = Array.from(document.querySelectorAll("[data-animated-content]"));
          return list.length > 0 && list.every((el) => el.style.opacity === "" && el.style.transform === "");
        },
        null,
        { timeout: 2000 }
      )
      .catch(() => {});
    const after = await snapshot(page);
    record("reduced", "live change clears armed wrappers", after.every(isSettled), after.filter(isSettled).length + "/" + after.length);
    await context.close();
  } catch (error) {
    record("reduced", "live change run", false, error.message);
    await context.close();
  }
}

/* --------------------------- focusin reveal ---------------------------- */
async function runFocusReveal() {
  const { context, page } = await openPage({ width: 1280 }, "focus reveal");
  try {
    await loadPath(page, "/", 700);
    const target = await page.evaluate(() => {
      const list = Array.from(document.querySelectorAll("[data-animated-content]"));
      for (let index = 0; index < list.length; index += 1) {
        const el = list[index];
        const armed =
          el.style.opacity === "0" ||
          Array.from(el.children).some((child) => child instanceof HTMLElement && child.style.opacity === "0");
        const focusable = el.querySelector("a[href], button:not([disabled]), input, select, textarea");
        if (armed && focusable) {
          const before = window.scrollY;
          focusable.focus({ preventScroll: true });
          const cs = getComputedStyle(el);
          const transformOk = cs.transform === "none" || cs.transform === "matrix(1, 0, 0, 1, 0, 0)";
          const childrenVisible = Array.from(el.children).every((child) => {
            if (!(child instanceof HTMLElement)) return true;
            const childStyle = getComputedStyle(child);
            const childTransform = childStyle.transform;
            return (
              Number(childStyle.opacity) >= 0.999 &&
              (childStyle.filter === "none" || childStyle.filter === "") &&
              (childTransform === "none" || childTransform === "matrix(1, 0, 0, 1, 0, 0)") &&
              child.style.opacity === ""
            );
          });
          return {
            index,
            before,
            after: window.scrollY,
            opacity: Number(cs.opacity),
            transform: cs.transform,
            filter: cs.filter,
            inlineOpacity: el.style.opacity,
            inlineFilter: el.style.filter,
            transformOk,
            childrenVisible,
            animations: el.getAnimations().length,
          };
        }
      }
      return { index: -1 };
    });
    record("focus", "armed wrapper with focusable found", target.index >= 0, target.index);
    if (target.index >= 0) {
      const visibleImmediately =
        target.opacity >= 0.999 &&
        target.transformOk &&
        (target.filter === "none" || target.filter === "") &&
        target.inlineOpacity === "" &&
        target.inlineFilter === "" &&
        target.childrenVisible &&
        target.animations === 0;
      record("focus", "focusin reveals immediately with no delay", visibleImmediately, JSON.stringify({ opacity: target.opacity, transform: target.transform, filter: target.filter, animations: target.animations, children: target.childrenVisible }));
      record("focus", "focusin does not scroll", target.before === target.after, target.before + " -> " + target.after);
    }
    await context.close();
  } catch (error) {
    record("focus", "run", false, error.message);
    await context.close();
  }
}

/* --------------------------------- CLS --------------------------------- */
async function runCls() {
  for (const route of [
    { path: "/", min: 3 },
    { path: "/projects/n8n-ai-career-platform", min: 9 },
  ]) {
    const context = await newContext({ width: 1280 });
    await context.addInitScript(() => {
      window.__qaCls = 0;
      try {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) window.__qaCls += entry.value;
          }
        }).observe({ type: "layout-shift", buffered: true });
      } catch {}
    });
    const page = await context.newPage();
    track(page, "cls " + route.path);
    try {
      await loadPath(page, route.path, 500);
      const count = await page.evaluate(() => document.querySelectorAll("[data-animated-content]").length);
      for (let index = 0; index < count; index += 1) {
        await page.evaluate((i) => {
          const el = document.querySelectorAll("[data-animated-content]")[i];
          el?.scrollIntoView({ block: "center", inline: "nearest" });
        }, index);
        const settled = await waitForSettled(page, index, 12000);
        if (!settled.settled) {
          record("cls", route.path + " wrapper " + index + " settled before reading CLS", false, JSON.stringify(settled.entry).slice(0, 140));
        }
        await page.waitForTimeout(120);
      }
      await page.waitForTimeout(500);
      const cls = await page.evaluate(() => window.__qaCls ?? -1);
      record("cls", route.path + " CLS < 0.1", cls >= 0 && cls < 0.1, Number(cls).toFixed(4));
      await context.close();
    } catch (error) {
      record("cls", route.path + " run", false, error.message);
      await context.close();
    }
  }
}

/* ------------------------- behavior + cleanup -------------------------- */
async function runRevealRoute(route) {
  const { context, page } = await openPage({ width: 1280 }, "reveal " + route.name);
  try {
    await loadPath(page, route.path, 800);
    const initial = await snapshot(page);
    record("reveal", route.name + " wrapper count", initial.length >= route.min, initial.length + " >= " + route.min);

    const aboveFoldBad = initial.filter((entry) => entry.top < entry.vh && (isArmed(entry) || !isSettled(entry)));
    record("reveal", route.name + " above-fold blocks stay visible", aboveFoldBad.length === 0, aboveFoldBad.length + " bad");

    const armedInitial = initial.filter(isArmed);
    const belowFoldUnarmed = initial.filter((entry) => entry.top >= entry.vh && !isArmed(entry));
    record("reveal", route.name + " below-fold blocks armed", belowFoldUnarmed.length === 0, armedInitial.length + " armed / " + initial.length);

    const staggerTargets = initial.flatMap((entry) =>
      entry.children.filter((child) => child.inlineOpacity === "0")
    ).length;
    if (staggerTargets > 0) {
      const onChildren = initial.some(
        (entry) => entry.inlineOpacity === "" && entry.children.some((child) => child.inlineOpacity === "0")
      );
      record("reveal", route.name + " staggered children armed", onChildren, staggerTargets + " children");
    }

    let allSettled = true;
    for (let index = 0; index < initial.length; index += 1) {
      await page.evaluate((i) => {
        const el = document.querySelectorAll("[data-animated-content]")[i];
        el?.scrollIntoView({ block: "center", inline: "nearest" });
      }, index);
      const result = await waitForSettled(page, index, 12000);
      if (!result.settled) {
        allSettled = false;
        record("reveal", route.name + " wrapper " + index + " settles", false, JSON.stringify(result.entry).slice(0, 180));
      }
    }
    await page.waitForTimeout(200);
    const visible = await waitForVisibleSettled(page, 12000);
    record("reveal", route.name + " all wrappers settle on entry", allSettled, visible.snap.filter(isSettled).length + "/" + visible.snap.length + " settled, " + visible.visibleCount + " in view root");
    record("reveal", route.name + " no leftover inline styles in viewport", visible.settled, visible.settledCount + "/" + visible.visibleCount + " visible wrappers");

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    record("reveal", route.name + " no horizontal overflow", overflow <= 0, overflow + "px");
    await context.close();
  } catch (error) {
    record("reveal", route.name + " run", false, error.message);
    await context.close();
  }
}

/* ------------------------------- replay ------------------------------- */
async function runReplay() {
  const { context, page } = await openPage({ width: 1280 }, "replay");
  try {
    await loadPath(page, "/", 800);
    const pick = await page.evaluate(() => {
      const list = Array.from(document.querySelectorAll("[data-animated-content]"));
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      for (let index = 0; index < list.length; index += 1) {
        const el = list[index];
        const rect = el.getBoundingClientRect();
        const hasArmedChildren = Array.from(el.children).some(
          (child) => child instanceof HTMLElement && child.style.opacity === "0"
        );
        const roomAbove = rect.bottom + window.scrollY + 80 <= maxScroll;
        if (
          rect.top >= window.innerHeight &&
          el.style.opacity === "0" &&
          !hasArmedChildren &&
          roomAbove
        ) {
          return { index, count: list.length };
        }
      }
      return { index: -1, count: list.length };
    });
    record("replay", "below-fold wrapper available for re-entry", pick.index >= 0, pick.index + " of " + pick.count);
    if (pick.index < 0) {
      await context.close();
      return;
    }
    const index = pick.index;

    await page.evaluate((i) => {
      document.querySelectorAll("[data-animated-content]")[i]?.scrollIntoView({
        block: "center",
        inline: "nearest",
      });
    }, index);
    const first = await waitForSettled(page, index, 12000);
    record("replay", "first entry settles before replay", first.settled, first.elapsedMs + "ms");

    await page.evaluate(() => window.scrollTo(0, 0));
    const armedBelow = await waitForArmedAt(page, index, "below", 8000);
    record(
      "replay",
      "re-arms after leaving below viewport",
      armedBelow.ok,
      armedBelow.entry ? "top " + armedBelow.entry.top + " / vh " + armedBelow.entry.vh : "missing"
    );

    const below = await replayEntry(page, index);
    record(
      "replay",
      "re-enters from below and animates",
      below.settled && below.sawOpacity && below.mutations > 0,
      "opacity " + below.sawOpacity + ", " + below.mutations + " style mutations, settled " + below.settled
    );

    await page.evaluate((i) => {
      const el = document.querySelectorAll("[data-animated-content]")[i];
      if (!el) return;
      const bottomDoc = el.getBoundingClientRect().bottom + window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo(0, Math.min(bottomDoc + 80, maxScroll));
    }, index);
    const armedAbove = await waitForArmedAt(page, index, "above", 8000);
    record(
      "replay",
      "re-arms after leaving above viewport",
      armedAbove.ok,
      armedAbove.entry ? "bottom " + (armedAbove.entry.top + armedAbove.entry.height) : "missing"
    );

    const above = await replayEntry(page, index);
    record(
      "replay",
      "re-enters from above and animates",
      above.settled && above.sawOpacity && above.mutations > 0,
      "opacity " + above.sawOpacity + ", " + above.mutations + " style mutations, settled " + above.settled
    );

    await context.close();
  } catch (error) {
    record("replay", "run", false, error.message);
    await context.close();
  }
}

/* ------------------------------ layout -------------------------------- */
async function runLayoutMatrix() {
  for (const route of ROUTES) {
    for (const theme of ["light", "dark"]) {
      for (const width of [375, 768, 1280]) {
        const { context, page } = await openPage({ width, theme }, "layout " + route.name);
        try {
          await loadPath(page, route.path, 650);
          const probe = await page.evaluate(() => {
            const list = Array.from(document.querySelectorAll("[data-animated-content]"));
            const hiddenAbove = list.filter((el) => {
              const rect = el.getBoundingClientRect();
              if (rect.top >= window.innerHeight) return false;
              const cs = getComputedStyle(el);
              return (
                Number(cs.opacity) < 0.999 ||
                !(cs.transform === "none" || cs.transform === "matrix(1, 0, 0, 1, 0, 0)") ||
                el.style.opacity === "0"
              );
            }).length;
            return {
              count: list.length,
              overflow: document.documentElement.scrollWidth - window.innerWidth,
              dark: document.documentElement.classList.contains("dark"),
              hiddenAbove,
            };
          });
          record("layout", route.name + " " + theme + " " + width + " wrappers", probe.count >= route.min, probe.count);
          record("layout", route.name + " " + theme + " " + width + " no overflow", probe.overflow <= 0, probe.overflow + "px");
          record("layout", route.name + " " + theme + " " + width + " theme applied", probe.dark === (theme === "dark"), probe.dark);
          record("layout", route.name + " " + theme + " " + width + " above-fold visible", probe.hiddenAbove === 0, probe.hiddenAbove);
          await context.close();
        } catch (error) {
          record("layout", route.name + " " + theme + " " + width + " run", false, error.message);
          await context.close();
        }
      }
    }
    // 320px overflow only in light theme.
    const { context, page } = await openPage({ width: 320, theme: "light" }, "layout 320 " + route.name);
    try {
      await loadPath(page, route.path, 600);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      record("layout", route.name + " light 320 no overflow", overflow <= 0, overflow + "px");
      await context.close();
    } catch (error) {
      record("layout", route.name + " light 320 run", false, error.message);
      await context.close();
    }
  }
}

/* --------------------------------- main -------------------------------- */
try {
  await waitForServer();
  browser = await chromium.launch();
  await runRawHtml();
  await runNoJs();
  await runRevealRoute(ROUTES[0]);
  await runRevealRoute(ROUTES[1]);
  await runRevealRoute(ROUTES[2]);
  await runRevealRoute(ROUTES[3]);
  await runRevealRoute(ROUTES[4]);
  await runRevealRoute(ROUTES[5]);
  await runRevealRoute(ROUTES[6]);
  await runReplay();
  await runReducedMotion();
  await runFocusReveal();
  await runCls();
  await runLayoutMatrix();
} catch (error) {
  errors.push("top-level: " + (error?.stack ?? error));
} finally {
  if (browser) await browser.close();
}

const width = Math.max(...rows.map((row) => row.group.length + row.name.length), 20);
for (const row of rows) {
  const label = (row.group + " | " + row.name).padEnd(width + 4);
  console.log((row.pass ? "PASS" : "FAIL") + " | " + label + " | " + row.measured);
}
const failed = rows.filter((row) => !row.pass);
console.log("\n" + (rows.length - failed.length) + "/" + rows.length + " checks passed");
if (failed.length > 0) {
  console.log("\nFailures:");
  for (const row of failed) console.log("- " + row.group + " | " + row.name + " | " + row.measured);
}
if (errors.length > 0) {
  console.log("\nConsole/page errors:");
  for (const line of Array.from(new Set(errors))) console.log("- " + line);
}
process.exitCode = failed.length > 0 || errors.length > 0 ? 1 : 0;
