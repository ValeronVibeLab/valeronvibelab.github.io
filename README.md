# ValeronVibeLab

Static website for the ValeronVibeLab digital lab. Current site version: **0.2.11**.

The site does not collect names, keys, or chat data.

## Files

- `index.html` — self-contained static site (styles, scripts, and images embedded).
- `resources/GLOBAL_INSTRUCTIONS_RU.md` and `resources/GLOBAL_INSTRUCTIONS_EN.md` — downloadable global instruction templates, available independently of BrainBox releases.
- `guide.html` — bilingual BrainBox Core setup and user guide.
- `resources/BRAINBOX_USER_GUIDE_RU.md` and `resources/BRAINBOX_USER_GUIDE_EN.md` — downloadable copies of the guide.
- `.nojekyll` — retained for GitHub Pages.

## Local review

Open `index.html` in a current browser. Review Home, Downloads, project pages, EN/RU switching, gallery navigation, image enlargement, and Escape-to-close. The selected language is stored in `localStorage`.

Before publishing, verify that both files under `resources/` download over HTTP, confirm their contents and hashes, check the desktop and narrow mobile layouts, inspect browser Console/Network for errors and missing files, and review `git diff`.

## Publish and rollback

The site is served from the `main` branch root through GitHub Pages. A push to `main` publishes the update. The previous published state is preserved by tag `website-before-v0.2.6`. To roll back, revert the v0.2.6 commit and push the revert; do not rewrite Git history.

## Current BrainBox release

BrainBox Core 0.5.0-beta — MUTAGEN is the current GitHub release. Intelligence evolves. The site links to the public Windows x64 ZIP, public source and SHA256SUMS.txt. The public edition excludes voice features. GGUF models are supplied separately.

For future releases, keep download links disabled until the matching tagged release and each asset are published and verified. Do not add API keys, personal data, chat history, logs, or application archives to this repository.

Official site: https://valeronvibelab.github.io/
