# Arasaka Corporation — Restoration Year 1 (`arasaka.com` v7)

**Order Endures. Security. Capital. Continuity.**

An open-source, bilingual English/Japanese design-fiction flagship imagining Arasaka Corporation after 2077 under Chairman Saburo Arasaka's restored leadership (`Restoration Year 1 / 再興元年`).

[Live Website](https://www.arasaka.com/) · [日本語版](https://www.arasaka.com/ja/) · [Relic 2.0](https://www.arasaka.com/products/relic/) · [Secure Your Soul](https://www.arasaka.com/research/engram-technology/) · [Records Office Archive](https://www.arasaka.com/archive/)

![The Tokyo headquarters and Relic opening](docs/screenshots/desktop.jpg)

[English phone view](docs/screenshots/mobile.jpg) · [Japanese phone view](docs/screenshots/mobile-ja.jpg) · [Archive](docs/screenshots/archive.jpg)

The project asks what a corporation would put on the public record if it could hold a person's memories in trust. Read the announcement that waterfront operations have resumed, then look for the key left on the counter in [the Day 1 report](https://www.arasaka.com/archive/territorial-access/).

Arasaka, Relic, Mikoshi and the people and places of Cyberpunk are borrowed foundations. The restored administration, its offices and correspondence, and the three cases below are our speculative continuation, not an official timeline.

## Two-Voice Architecture

- **Public Corporate Voice (`/` through `/operations/*`):** Sovereign, gleaming corporate prose in both English and natural Japanese business *keigo* (`荒坂`, `神輿`, `信玄`, `幸村`, `正宗`, `謙信`, `鯨`). Public pages showcase **Secure Your Soul**, Chairman Saburo Arasaka's Restoration Year 1 address, group announcements, global operations, and eight core hardware/neural platforms without out-of-universe interruptions inside `<main>`.
- **Subterranean Archive Voice (`/archive/*`):** Three independent case chronologies rendered on warm archival paper (`#ECEAE4`) with crimson *hanko* seals (`荒坂文書管理室`) and `稟議` (*ringi*) approval chains:
  - **NC-0417 / The Cost of Continuity** (`Day +0` to `+44`): A family asks to bring a preserved personality home.
  - **NC-1102 / The Regional Transition** (`Day +0` to `+7`): Cargo bays proclaim transition complete while a maintenance crew leaves its cabinet key at the turnstile.
  - **NC-1189 / Post-Restoration Loyalty Review** (`Day +0` to `+11`): Pre-dawn badge deactivation and executive reallocation without severance.
- **Honest Provenance:** Unofficial attribution, franchise rights notices, and Geoff Woo credit ([X / @geoffwoo](https://x.com/geoffwoo)) live strictly in the persistent `<footer>`, structured JSON-LD, repository documentation, and the dedicated [/about/](/about/) colophon page.

## Information Architecture (72 Canonical URLs)

Thirty-six localized pages are built cleanly in English and Japanese (`/` and `/ja/`):

| Section | English Routes (Japanese prefixed with `/ja`) |
| --- | --- |
| Home | `/` |
| Divisions | `/businesses/`, `/businesses/security/`, `/businesses/banking/`, `/businesses/technology/` |
| Platforms & Arms | `/products/`, plus `relic/`, `mikoshi/`, `cyberdeck/`, `mantis-blades/`, `shingen/`, `yukimura/`, `masamune/`, `kenshin/` |
| Bio-Neural Research | `/research/`, `/research/engram-technology/` |
| Company & Dispatches | `/company/`, `/company/organization/`, `/company/newsroom/` |
| Global Operations | `/operations/`, `/operations/tokyo/`, `/operations/night-city/`, `/operations/orbital/` |
| Classified Archive | `/archive/`, plus 11 dossiers spanning `NC-0417`, `NC-1102`, and `NC-1189` |
| Colophon | `/about/` |

## Visual System & Progressive Modules

- **Locations.** Tokyo headquarters, the Night City waterfront and Orbital Node 01 have separate phone crops. Location controls use buttons, arrow keys or a horizontal swipe, with no timed rotation.
- **The Westbound Platform.** A silent, 15-second motion study offers a [portrait cut](assets/films/westbound-portrait-v7.mp4) and a [wide cut](assets/films/westbound-wide-v7.mp4). The homepage and Relic page request the MP4 only after activation. The record is accessible independently of playback.
- **Inspection and research.** One object viewer per product, optional annotations, comparison with explicit replacement, a photographic continuity sequence and an operations directory. Static HTML retains all views and records.
- **Discovery.** Content-hashed search indexes, exact document matches before references, keyboard navigation, ordinary language links and reduced-motion support. No application server or third-party scripts.

## Develop & Verify

The website is static. Regenerate the committed HTML with Node.js 24+, then check it with Python 3:

```bash
node scripts/build-site.mjs
python3 scripts/verify_site.py
node scripts/verify-narrative.mjs
node --check app.js
git diff --check
python3 -m http.server 4187
```

With the server running at `http://127.0.0.1:4187`, run `node scripts/verify-browser.mjs` with Playwright and Chromium installed. Set `CHROME_PATH` for a system Chrome installation with H.264 playback. See [design QA](design-qa.md) for coverage.

Media builds are optional. Use `sharp`, `@napi-rs/canvas` and `lucide` for images and a local FFmpeg with libx264 for motion. Regenerate social images after a title or lead-image change; the Japanese cards require a Japanese system font. The old Python image builder targets v6 only and would overwrite the current manifest.

```bash
node scripts/prepare-images.mjs --images-only
node scripts/build-site.mjs
node scripts/prepare-images.mjs --social-only
node scripts/render-film.cjs
```

## Rights & Attribution

Code and original prose are MIT licensed (see [LICENSE](LICENSE)). This project is unofficial and unaffiliated with CD PROJEKT RED or R. Talsorian Games. See [CONTENT-SOURCES.md](docs/CONTENT-SOURCES.md), [WORLD-BIBLE.md](docs/WORLD-BIBLE.md), and [assets/ATTRIBUTION.md](assets/ATTRIBUTION.md) for provenance boundaries.
