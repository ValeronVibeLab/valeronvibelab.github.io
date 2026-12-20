# ValeronVibeLab

Static website for the ValeronVibeLab digital lab. Current site version: **0.2.13**.

The site does not collect names, keys, or chat data.

## Files

- `index.html` — self-contained static site (styles, scripts, and images embedded).
- `resources/GLOBAL_INSTRUCTIONS_RU.md` and `resources/GLOBAL_INSTRUCTIONS_EN.md` — downloadable global instruction templates, available independently of BrainBox releases.
- `guide.html` — bilingual Project Orfen setup and user guide.
- `resources/ORFEN_USER_GUIDE_RU.md` and `resources/ORFEN_USER_GUIDE_EN.md` — primary sources for the user guide.
- `resources/BRAINBOX_USER_GUIDE_RU.md` and `resources/BRAINBOX_USER_GUIDE_EN.md` — compatibility copies for previously published links.

When updating the guide, synchronously update the Russian and English Markdown and HTML versions. Keep the sections, instructions, technical details, warnings, and links consistent. Update the compatibility copies as well.
- `.nojekyll` — retained for GitHub Pages.

## Local review

Open `index.html` in a current browser. Review Home, Downloads, project pages, EN/RU switching, gallery navigation, image enlargement, and Escape-to-close. The selected language is stored in `localStorage`.

Before publishing, verify that both files under `resources/` download over HTTP, confirm their contents and hashes, check the desktop and narrow mobile layouts, inspect browser Console/Network for errors and missing files, and review `git diff`.

## Publish and rollback

The site is served from the `main` branch root through GitHub Pages. A push to `main` publishes the update. The previous published state is preserved by tag `website-before-v0.2.6`. To roll back, revert the v0.2.6 commit and push the revert; do not rewrite Git history.

## Current Project Orfen release

Project Orfen 0.6.0-beta — RECOMBINANT is available from the [GitHub release](https://github.com/ValeronVibeLab/Orfen/releases/tag/v0.6.0-beta). The Public edition excludes voice features. GGUF models are supplied separately.

Official site: https://valeronvibelab.github.io/
