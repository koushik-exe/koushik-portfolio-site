import { chromium } from "@playwright/test";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { access, mkdir, readFile } from "node:fs/promises";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const outDir = resolve(root, "public/lanyard");

const PORTRAITS = [
  { file: "portrait.jpg", mime: "image/jpeg" },
  { file: "portrait.jpeg", mime: "image/jpeg" },
  { file: "portrait.png", mime: "image/png" },
  { file: "portrait.webp", mime: "image/webp" },
];

/** The owner's square photo lives next to this script (not under public/) — only the rendered card face ships. */
async function findPortrait() {
  for (const candidate of PORTRAITS) {
    const path = resolve(here, candidate.file);
    try {
      await access(path);
      return { ...candidate, path };
    } catch {
      // keep looking
    }
  }
  return null;
}

const FACES = [
  {
    file: "front.html",
    out: "card-front.png",
    ground: "#f8fafc",
  },
  {
    file: "back.html",
    out: "card-back.png",
    ground: "#070b14",
  },
];

const REQUIRED_FONTS = [
  '800 42px "Syne"',
  '600 19px "Inter"',
  '500 12px "IBM Plex Mono"',
];

await mkdir(outDir, { recursive: true });

const portrait = await findPortrait();
if (portrait) console.log("portrait:", portrait.path);
else console.log("portrait: none — the geometric placeholder will render");

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1024, height: 1440 },
  deviceScaleFactor: 1,
});

for (const face of FACES) {
  await page.goto(`file://${resolve(here, face.file)}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  // The rounded mock corner and drop shadow belong to the presentation sheet;
  // the 3D card has its own radius, so the texture must be square and opaque.
  await page.addStyleTag({
    content: `#card{border-radius:0 !important;box-shadow:none !important}html,body,#stage{background:${face.ground} !important}`,
  });
  await page.evaluate(async () => {
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  });

  if (portrait && (await page.$("[data-portrait-frame]"))) {
    const bytes = await readFile(portrait.path);
    const src = `data:${portrait.mime};base64,${bytes.toString("base64")}`;
    await page.evaluate((imageSrc) => {
      const frame = document.querySelector("[data-portrait-frame]");
      if (!frame) return;
      // The placeholder is only for a missing portrait; remove it so its
      // crop marks cannot show through the photo's multiply blend.
      frame.querySelector("[data-portrait-placeholder]")?.remove();
      frame.replaceChildren();
      const image = document.createElement("img");
      image.src = imageSrc;
      image.alt = "";
      image.style.cssText =
        "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;";
      frame.appendChild(image);
    }, src);
    await page.evaluate(async () => {
      await Promise.all(
        [...document.images].map((image) =>
          image.decode ? image.decode().catch(() => {}) : Promise.resolve(),
        ),
      );
    });
  }

  await page.evaluate(async (fonts) => {
    await Promise.all(fonts.map((font) => document.fonts.load(font)));
    await document.fonts.ready;
  }, REQUIRED_FONTS);

  const fontOk = await page.evaluate((fonts) => {
    const missing = fonts.filter((font) => !document.fonts.check(font));
    return { ok: missing.length === 0, missing };
  }, REQUIRED_FONTS);
  if (!fontOk.ok) {
    throw new Error(`${fontOk.missing.join(", ")} did not load for ${face.file}`);
  }

  const layout = await page.evaluate(() => {
    const card = document.querySelector("#card");
    const top = document.querySelector(".top-bar");
    return {
      cardHeight: card?.offsetHeight ?? 0,
      scrollHeight: card?.scrollHeight ?? 0,
      scrollWidth: card?.scrollWidth ?? 0,
      topBarY: top?.offsetTop ?? -1,
    };
  });
  console.log(
    face.out,
    "layout",
    JSON.stringify(layout),
  );
  if (layout.scrollHeight > 620 || layout.scrollWidth > 441) {
    throw new Error(`${face.file} overflows its 440×618.75 card`);
  }
  if (layout.topBarY < 48) {
    throw new Error(`${face.file} top bar enters the die-cut slot band`);
  }

  await page.screenshot({
    path: resolve(outDir, face.out),
    clip: { x: 0, y: 0, width: 1024, height: 1440 },
  });
  console.log("wrote", `public/lanyard/${face.out}`);

  const box = await page.evaluate(() => {
    const stage = document.querySelector("#stage").getBoundingClientRect();
    const frame = document.querySelector("[data-portrait-frame]")?.getBoundingClientRect();
    if (!frame) return null;
    return {
      x: (frame.left - stage.left) / stage.width,
      y: (frame.top - stage.top) / stage.height,
      w: frame.width / stage.width,
      h: frame.height / stage.height,
    };
  });
  if (box) console.log("portrait frame (normalized)", JSON.stringify(box));
}

await browser.close();
