# ValeronVibeLab

Static website for the ValeronVibeLab digital lab. Current site version: **0.2.2**.

## Files

- `index.html` — self-contained static site (styles, scripts, and images embedded).
- `resources/GLOBAL_INSTRUCTIONS_RU.md` and `resources/GLOBAL_INSTRUCTIONS_EN.md` — downloadable global instruction templates, available independently of BrainBox releases.
- `.nojekyll` — retained for GitHub Pages.

## Local review

Open `index.html` in a current browser. Review Home, Downloads, project pages, EN/RU switching, gallery navigation, image enlargement, and Escape-to-close. The selected language is stored in `localStorage`.

Before publishing, verify that both files under `resources/` download over HTTP, confirm their contents and hashes, check the desktop and narrow mobile layouts, inspect browser Console/Network for errors and missing files, and review `git diff`.

## Publish and rollback

The site is served from the `main` branch root through GitHub Pages. A push to `main` publishes the update. The previous published v0.1.9 snapshot is preserved by tag `website-v0.1.9` at commit `131ec9ebdfd8ad3e1e4b64f95c282fa6c6cd5af7`. To roll back, revert the v0.2.2 commit and push the revert; do not rewrite Git history.

BrainBox binary links must remain inactive until the matching GitHub Release and assets are actually published and verified. Do not add API keys, personal data, chat history, logs, or application archives to this repository.

Official site: https://valeronvibelab.github.io/
