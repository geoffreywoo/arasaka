import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { assets } from "./site-content.mjs";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const lucide = require("lucide");
const root = resolve(import.meta.dirname, "..");
const { createCanvas, loadImage } = require("@napi-rs/canvas");
const assetPath = (name) => resolve(root, "assets", name);
const metadata = JSON.parse(await readFile(assetPath("image-manifest.json"), "utf8"));
const panels = {
  "private-bank": [0, 0, 834, 469],
  photonics: [841, 0, 831, 469],
  badge: [840, 472, 496, 455],
  "relic-window": [686, 85, 660, 418],
};
const mark = await loadImage(assetPath("arasaka-mark-white.png"));
const facadeMark = await loadImage(await sharp(assetPath("arasaka-lockup-white.png")).trim().png().toBuffer());
const wordmark = await loadImage(assetPath("arasaka-wordmark-clean-white.png"));

// Project the supplied identity onto the blank stone facade, before deriving both crops.
async function plaza(source) {
  const photo = await loadImage(await sharp(source).png().toBuffer());
  const canvas = createCanvas(photo.width, photo.height);
  const ctx = canvas.getContext("2d");
  ctx.drawImage(photo, 0, 0);
  ctx.transform(1, 0.25, 0.048, 1, 1399, 291);
  ctx.globalAlpha = 0.83;
  ctx.drawImage(facadeMark, 167, 0, 252, 252, -60, -76, 120, 146);
  return canvas.toBuffer("image/png");
}

if (!process.argv.includes("--social-only")) {
  for (const [key, { stem }] of Object.entries(assets)) {
    if (!stem.endsWith("-v7")) continue;
    const original = key === "relic-window" ? "relic-hero-v6" : panels[key] ? "dispatches-v7" : stem;
    const path = assetPath("source/" + original + ".png");
    let pipeline = sharp(key === "tokyo-central" ? await plaza(path) : path);
    if (panels[key]) {
      const [left, top, width, height] = panels[key];
      pipeline = pipeline.extract({ left, top, width, height });
    }
    const {
      data,
      info: { width, height },
    } = await pipeline.png().toBuffer({ resolveWithObject: true });
    const widths = [...new Set([480, Math.min(960, width), width])];
    metadata[key] = { width, height, widths };
    for (const w of widths) {
      const resized = sharp(data).resize(w);
      await resized.jpeg({ quality: 88, mozjpeg: true }).toFile(assetPath(stem + "-" + w + ".jpg"));
      await resized.webp({ quality: 85 }).toFile(assetPath(stem + "-" + w + ".webp"));
    }
    if (key === "waterfront") {
      await sharp(data)
        .extract({ left: 1056, top: 0, width: 736, height: 836 })
        .webp({ quality: 76 })
        .toFile(assetPath(stem + "-gate.webp"));
      await sharp(data)
        .extract({ left: 65, top: 0, width: 760, height: 836 })
        .webp({ quality: 87 })
        .toFile(assetPath(stem + "-mobile.webp"));
    }
    if (key === "tokyo-central") {
      await sharp(data)
        .extract({ left: 964, top: 0, width: 762, height: 836 })
        .resize(680)
        .webp({ quality: 76 })
        .toFile(assetPath(stem + "-mobile.webp"));
    }
  }
  await sharp(assetPath("source/orbital-campus-v6.png"))
    .extract({ left: 615, top: 0, width: 755, height: 768 })
    .webp({ quality: 87 })
    .toFile(assetPath("orbital-campus-v7-mobile.webp"));
  await writeFile(assetPath("image-manifest.json"), JSON.stringify(metadata, null, 2) + "\n");
  // Vendor only the Lucide paths used by the static interface.
  const icons = [
    "Menu",
    "X",
    "ArrowUpRight",
    "Search",
    "ArrowLeft",
    "ArrowRight",
    "ArrowDown",
    "Play",
    "Layers",
    "MapPin",
    "Check",
    "Plus",
    "Shield",
  ]
    .map((name) => {
      const node = lucide.icons[name];
      const paths = node
        .map(
          ([tag, attrs]) =>
            `<${tag} ${Object.entries(attrs)
              .map(([key, value]) => `${key}="${value}"`)
              .join(" ")}/>`,
        )
        .join("");
      const id = name.replace(/[A-Z]/g, (c, i) => `${i ? "-" : ""}${c.toLowerCase()}`);
      return `<symbol id="icon-${id}" viewBox="0 0 24 24">${paths}</symbol>`;
    })
    .join("");
  await writeFile(
    resolve(root, "assets/icons.svg"),
    `<svg class="icon-sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${icons}</svg>\n`,
  );
}

if (!process.argv.includes("--images-only")) {
  const manifest = JSON.parse(await readFile(resolve(root, "scripts/page-manifest.json"), "utf8"));
  for (const entry of manifest.pages) {
    const canvas = createCanvas(1200, 630),
      ctx = canvas.getContext("2d");
    const img = await loadImage(
      await sharp(resolve(root, entry.image.slice(1)))
        .resize(1200, 630)
        .jpeg({ quality: 96 })
        .toBuffer(),
    );
    ctx.drawImage(img, 0, 0);
    const fade = ctx.createLinearGradient(0, 260, 0, 630);
    fade.addColorStop(0, "rgba(5,6,7,0)");
    fade.addColorStop(0.78, "rgba(5,6,7,.94)");
    fade.addColorStop(1, "#050607");
    ctx.fillStyle = fade;
    ctx.fillRect(0, 260, 1200, 370);
    ctx.fillStyle = "#f93027";
    ctx.fillRect(50, 410, 66, 6);
    ctx.fillStyle = "#fff";
    const title =
      entry.id === "home" ? (entry.lang === "ja" ? "荒坂株式会社" : "Arasaka Corporation") : entry.cardTitle;
    for (let size = 64; size >= 22; size -= 2) {
      ctx.font =
        "bold " + size + "px " + (entry.lang === "ja" ? '"Hiragino Sans", sans-serif' : "Helvetica, sans-serif");
      if (ctx.measureText(title).width < 1100) break;
    }
    ctx.fillText(title, 48, 500, 1100);
    ctx.drawImage(mark, 48, 538, 50, 50);
    ctx.drawImage(wordmark, 114, 546, 228, 35);
    await writeFile(resolve(root, entry.social.slice(1)), canvas.toBuffer("image/jpeg", 89));
  }
}
