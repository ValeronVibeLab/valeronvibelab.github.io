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

## Current BrainBox release

BrainBox Core 0.3.1-beta is published as a GitHub pre-release. The site links directly to the release tag for the portable ZIP, Piper/eSpeak corresponding-source archive, and SHA-256 file. Large release assets stay in GitHub Releases rather than this repository.

The portable ZIP includes Lira Voice 70k. Its model-specific redistribution rights have not been independently confirmed; the project owner authorized publication with this uncertainty disclosed in the release notes and model card. The training audio corpus is not distributed.

For future releases, keep download links disabled until the matching tagged release and each asset are published and verified. Do not add API keys, personal data, chat history, logs, or application archives to this repository.

Official site: https://valeronvibelab.github.io/
