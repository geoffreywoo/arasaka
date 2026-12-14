# Asset Attribution

## The Westbound Platform / v7

The six new AI-generated sources in `assets/source/*-v7.png` are fictional reconstructions. No footage is taken from the game, a film or a real station.

- `tokyo-central`: the blank facade carries the circular crest from the supplied lockup, projected separately by `scripts/prepare-images.mjs`. The header, previews and film use the full supplied wordmark.
- `waterfront`: the skyline and the employees outside the gate are two crops of a single rainy shift change. The orbital mobile image reframes the existing v6 orbital master.
- `dispatches`: the bank, wafer laboratory and returned identification badge are separate crops. The Relic detail is a close crop of the same v6 cartridge used in the overview.
- `westbound`, `maglev`, `appointment`: motion-composited stills with train movement, camera moves, highlights and rain. The film also uses the v6 Relic and Mikoshi masters. The station and consultation are interpretations of NC-0417, not canonical events. The silent portrait (720 x 900) and wide (1280 x 720) cuts are encoded at 24 fps. See `scripts/render-film.cjs`.

The 72 language-specific v7 preview cards use versioned filenames. Original photography concepts, generated art, the supplied identity and franchise material are not granted a blanket license by the project's code license.

## Restoration Year 1 / v6 Release

Twenty-two cohesive AI-generated photographic masters are stored in `assets/source/*-v6.png` (`1376×768`) and documented in [generation-inputs.json](generation-inputs.json). Responsive WebP and JPEG derivatives (`480`, `960`, `1600`), dedicated vertical mobile compositions (`hero-monolith-v6-mobile.webp`, `relic-hero-v6-mobile.webp`), and localized English/Japanese OpenGraph social cards (`assets/social/*-{en,ja}.jpg`) are built by `scripts/prepare_images.py`.

All generated imagery consists of original design-fiction reconstructions rather than extracted game meshes, screenshots, or real-world manufacturer photography. Supplied Arasaka mark and wordmark graphics (`arasaka-mark-white.png`, `arasaka-mark-favicon.png`, `arasaka-wordmark-clean-white.png`) remain separate from generated photography and are composited cleanly via HTML and social card templates.

## Icons & Typography

- `assets/icons.svg` bundles selected Lucide icon paths (see [LUCIDE-LICENSE.txt](LUCIDE-LICENSE.txt)).
- The home display face is Orbitron (see [ORBITRON-LICENSE.txt](ORBITRON-LICENSE.txt)).
- Self-hosted WOFF2 fonts in `assets/fonts/` (`Chakra Petch`, `IBM Plex Sans`, `IBM Plex Mono`, `Shippori Mincho`) are licensed under SIL Open Font License 1.1 (see `assets/fonts/FONTS-LICENSE.txt`).
- Earlier `v3`, `v4`, and `v5` media families remain archived in the repository as historical material.

This website is an unofficial, independent design-fiction project by Geoff Woo and is unaffiliated with CD PROJEKT RED or R. Talsorian Games.
