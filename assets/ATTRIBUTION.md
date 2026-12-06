# Asset Attribution

## Restoration Year 1 / v6 Release

Twenty-two cohesive AI-generated photographic masters are stored in `assets/source/*-v6.png` (`1376×768`) and documented in [generation-inputs.json](generation-inputs.json). Responsive WebP and JPEG derivatives (`480`, `960`, `1600`), dedicated vertical mobile compositions (`hero-monolith-v6-mobile.webp`, `relic-hero-v6-mobile.webp`), and localized English/Japanese OpenGraph social cards (`assets/social/*-{en,ja}.jpg`) are built by `scripts/prepare_images.py`.

All generated imagery consists of original design-fiction reconstructions rather than extracted game meshes, screenshots, or real-world manufacturer photography. Supplied Arasaka mark and wordmark graphics (`arasaka-mark-white.png`, `arasaka-mark-favicon.png`, `arasaka-wordmark-clean-white.png`) remain separate from generated photography and are composited cleanly via HTML and social card templates.

## Icons & Typography

- `assets/icons.svg` bundles minimal geometric SVG paths compatible with Lucide UI iconography (see [LUCIDE-LICENSE.txt](LUCIDE-LICENSE.txt)).
- Self-hosted WOFF2 fonts in `assets/fonts/` (`Chakra Petch`, `IBM Plex Sans`, `IBM Plex Mono`, `Shippori Mincho`) are licensed under SIL Open Font License 1.1 (see `assets/fonts/FONTS-LICENSE.txt`).
- Earlier `v3`, `v4`, and `v5` media families remain archived in the repository as historical material.

This website is an unofficial, independent design-fiction project by Geoff Woo and is unaffiliated with CD PROJEKT RED or R. Talsorian Games.
