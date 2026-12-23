# Project Echo — Galactic Atlas 2100

Static, installable web app (PWA) presenting the nations, peoples and history of Project Echo in June 2100 CE.

- No build step: the repository root is the published site.
- All links are relative, so the atlas works from any subfolder.
- After changing a published file, bump the cache version in `sw.js` so installed copies update.

Preview locally with `python3 -m http.server` and open <http://localhost:8000>.
