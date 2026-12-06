#!/usr/bin/env python3
"""Prepare v6 responsive WebP/JPEG image derivatives, icons, and localized EN/JA social cards."""
from __future__ import annotations

import argparse
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
INPUTS_PATH = ASSETS / "generation-inputs.json"
IMAGE_MANIFEST_PATH = ASSETS / "image-manifest.json"
PAGE_MANIFEST_PATH = ROOT / "scripts/page-manifest.json"
SOCIAL_DIR = ASSETS / "social"

EN_BOLD_FONT = "/System/Library/Fonts/HelveticaNeue.ttc"
EN_MONO_FONT = "/System/Library/Fonts/Menlo.ttc"
JA_BOLD_FONT = "/System/Library/Fonts/ヒラギノ角ゴシック W6.ttc"

ICONS_SVG = """<svg class="icon-sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><symbol id="icon-menu" viewBox="0 0 24 24"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></symbol><symbol id="icon-x" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></symbol><symbol id="icon-search" viewBox="0 0 24 24"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></symbol><symbol id="icon-arrow-up-right" viewBox="0 0 24 24"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></symbol><symbol id="icon-arrow-down" viewBox="0 0 24 24"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></symbol><symbol id="icon-arrow-left" viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></symbol><symbol id="icon-layers" viewBox="0 0 24 24"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></symbol><symbol id="icon-shield" viewBox="0 0 24 24"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></symbol></svg>\n"""


def cover_crop(img: Image.Image, target_w: int, target_h: int, x_bias: float = 0.5) -> Image.Image:
    src_w, src_h = img.size
    target_ratio = target_w / target_h
    src_ratio = src_w / src_h
    if src_ratio > target_ratio:
        crop_h = src_h
        crop_w = int(round(crop_h * target_ratio))
        left = max(0, min(src_w - crop_w, int(round((src_w - crop_w) * x_bias))))
        box = (left, 0, left + crop_w, crop_h)
    else:
        crop_w = src_w
        crop_h = int(round(crop_w / target_ratio))
        top = max(0, min(src_h - crop_h, (src_h - crop_h) // 2))
        box = (0, top, crop_w, top + crop_h)
    return img.crop(box).resize((target_w, target_h), Image.Resampling.LANCZOS)


def prepare_images() -> None:
    inputs = json.loads(INPUTS_PATH.read_text(encoding="utf-8"))
    manifest: dict[str, dict[str, int]] = {}
    for key, spec in inputs.items():
        src_path = ROOT / spec["source"]
        if not src_path.is_file():
            raise FileNotFoundError(f"Missing master source image: {src_path}")
        with Image.open(src_path) as raw:
            img = raw.convert("RGB")
            w, h = img.size
            manifest[key] = {"width": w, "height": h}
            for target_w in (480, 960, 1600):
                target_h = int(round(h * (target_w / w)))
                resized = img.resize((target_w, target_h), Image.Resampling.LANCZOS)
                resized.save(ASSETS / f"{key}-v6-{target_w}.jpg", format="JPEG", quality=84, optimize=True, progressive=True)
                resized.save(ASSETS / f"{key}-v6-{target_w}.webp", format="WEBP", quality=82, method=4)
            if "mobileCrop" in spec:
                mc = spec["mobileCrop"]
                mobile_img = cover_crop(img, mc["width"], mc["height"], mc.get("xBias", 0.5))
                mobile_img.save(ASSETS / f"{key}-v6-mobile.webp", format="WEBP", quality=82, method=4)
    IMAGE_MANIFEST_PATH.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    (ASSETS / "icons.svg").write_text(ICONS_SVG, encoding="utf-8")
    print(f"Prepared {len(manifest)} v6 image families, responsive derivatives, and icons.svg.")


def load_font(path: str, size: int, index: int = 0) -> ImageFont.FreeTypeFont:
    try:
        return ImageFont.truetype(path, size=size, index=index)
    except Exception:
        return ImageFont.load_default()


def truncate_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_w: int) -> str:
    if draw.textlength(text, font=font) <= max_w:
        return text
    trimmed = text
    while len(trimmed) > 3 and draw.textlength(trimmed + "…", font=font) > max_w:
        trimmed = trimmed[:-1]
    return trimmed.rstrip() + "…"


def prepare_social_cards() -> None:
    if not PAGE_MANIFEST_PATH.is_file():
        raise FileNotFoundError("scripts/page-manifest.json not found; run scripts/build-site.mjs first.")
    data = json.loads(PAGE_MANIFEST_PATH.read_text(encoding="utf-8"))
    pages = data.get("pages", [])
    SOCIAL_DIR.mkdir(parents=True, exist_ok=True)

    mark = Image.open(ASSETS / "arasaka-mark-white.png").convert("RGBA").resize((46, 46), Image.Resampling.LANCZOS)
    wordmark_raw = Image.open(ASSETS / "arasaka-wordmark-clean-white.png").convert("RGBA")
    wm_w = 190
    wm_h = int(round(wordmark_raw.height * (wm_w / wordmark_raw.width)))
    wordmark = wordmark_raw.resize((wm_w, wm_h), Image.Resampling.LANCZOS)

    font_en_title = load_font(EN_BOLD_FONT, 30, index=1)
    font_en_eye = load_font(EN_MONO_FONT, 14, index=0)
    font_ja_title = load_font(JA_BOLD_FONT, 28, index=0)
    font_ja_eye = load_font(JA_BOLD_FONT, 15, index=0)

    for entry in pages:
        lang = entry["lang"]
        page_id = entry["id"]
        rel_img = entry["image"].lstrip("/")
        img_path = ROOT / rel_img
        if not img_path.is_file():
            raise FileNotFoundError(f"Missing backdrop image for {page_id}: {img_path}")

        with Image.open(img_path) as bg_raw:
            card = cover_crop(bg_raw.convert("RGB"), 1200, 630, 0.5).convert("RGBA")

        overlay = Image.new("RGBA", (1200, 630), (0, 0, 0, 0))
        odraw = ImageDraw.Draw(overlay)
        # Subtle top vignette + solid bottom obsidian architectural plate
        for y in range(320, 448):
            alpha = int(215 * ((y - 320) / 128) ** 1.4)
            odraw.line([(0, y), (1200, y)], fill=(7, 8, 9, alpha))
        odraw.rectangle([(0, 448), (1200, 630)], fill=(7, 8, 9, 245))
        odraw.rectangle([(48, 448), (1152, 450)], fill=(217, 30, 24, 255))
        card = Image.alpha_composite(card, overlay)

        card.paste(mark, (48, 550), mark)
        card.paste(wordmark, (108, 558), wordmark)

        draw = ImageDraw.Draw(card)
        eyebrow = entry.get("cardEyebrow") or ("ARASAKA CORPORATION" if lang == "en" else "荒坂株式会社")
        raw_title = entry.get("cardTitle") or entry["title"].split("|")[0].strip()

        if lang == "ja":
            draw.text((48, 470), truncate_text(draw, eyebrow, font_ja_eye, 1080), font=font_ja_eye, fill=(255, 77, 69, 255))
            draw.text((48, 502), truncate_text(draw, raw_title, font_ja_title, 1080), font=font_ja_title, fill=(243, 244, 246, 255))
            meta_tag = "再興元年 // 荒坂公式記録"
            tag_w = draw.textlength(meta_tag, font=font_ja_eye)
            draw.text((1152 - tag_w, 566), meta_tag, font=font_ja_eye, fill=(166, 171, 179, 255))
        else:
            draw.text((48, 472), truncate_text(draw, eyebrow.upper(), font_en_eye, 1080), font=font_en_eye, fill=(255, 77, 69, 255))
            draw.text((48, 500), truncate_text(draw, raw_title, font_en_title, 1080), font=font_en_title, fill=(243, 244, 246, 255))
            meta_tag = "RESTORATION YEAR 1 // ARASAKA.COM"
            tag_w = draw.textlength(meta_tag, font=font_en_eye)
            draw.text((1152 - tag_w, 566), meta_tag, font=font_en_eye, fill=(166, 171, 179, 255))

        out_path = SOCIAL_DIR / f"{page_id}-{lang}.jpg"
        card.convert("RGB").save(out_path, format="JPEG", quality=86, optimize=True, progressive=True)

    print(f"Prepared {len(pages)} genuinely localized EN/JA social cards in {SOCIAL_DIR}.")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--images-only", action="store_true")
    parser.add_argument("--social-only", action="store_true")
    args = parser.parse_args()
    if not args.social_only:
        prepare_images()
    if not args.images_only:
        prepare_social_cards()


if __name__ == "__main__":
    main()
