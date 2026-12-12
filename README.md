# Psyren — Website & Learning Hub

A redesigned, local-first Android app website with a single-violet-accent visual system with neutral light and graphite dark palettes, AI-generated editorial artwork, actual app screenshots, and a practical **How to Use Psyren** learning hub.

## Pages

- `index.html` — Product overview, interactive app tour, workflows, supported formats, privacy introduction, and FAQs.
- `how-to-use.html` — Seven organized guides: getting started, external AI → HTML, Web App Viewer, study organization, online URLs, Markdown/plain text, and more tools. Includes diagrams, topic-specific copyable prompts, downloadable starters, and troubleshooting.
- `privacy.html`, `terms.html`, `data-deletion.html` — Existing legal document content preserved, with updated shared navigation and styling.
- `assets/examples/index.html` — A self-contained photosynthesis study-page example with inline SVG diagrams, a conceptual graph, and a five-question quiz.

## Architecture

Production is **static HTML, CSS, and vanilla JavaScript**. There is no framework runtime, backend, database, or login. The source can be served directly without a build. The existing GitHub Pages deployment publishes `main` at the repository root. The source HTML contains content-fingerprinted CSS/JavaScript URLs, so this deployment does not require additional Pages settings or a build service. An optional Python build script can also assemble only public files for other hosting setups.

- `theme.css` — Shared semantic palette tokens and the accessible theme switch. Violet is the only accent; green/tan feature treatments have been replaced with neutral surfaces.
- `theme.js` — Early theme initialization, saved preferences, system preference changes, cross-tab synchronization, and storage-denied fallback. Loaded before styles to avoid flashing the wrong theme.
- `site.css` — Shared layouts, responsive rules, and locally hosted fonts; all colors use the shared tokens.
- `site.js` — Mobile navigation, accessible preview tabs, prompt topics, copy actions, guide section tracking, and reading progress.
- `legal.css` — Document-specific layout and table styles.
- `assets/app/` — Original app screenshots, labeled as such in the UI.
- `assets/psyren-knowledge.webp` — AI-generated decorative book artwork, optimized to approximately 34 KB. It is not an app screenshot.
- `assets/fonts/` — Self-hosted DM Sans and Manrope variable fonts with their licenses. No third-party font requests, analytics, or CDN dependencies are needed.
- `assets/examples/` — HTML, ZIP, Markdown, and plain-text starter downloads.

The learning hub clearly distinguishes an **external AI assistant** from Psyren's editor/viewer. It does not assume built-in AI generation, automatic cloud sync, or an exact save/import button label. Viewer instructions use tool names visible in the supplied app screenshots and note version-dependent UI differences.

## Local preview

With Python 3 installed:

```sh
python3 -m http.server 3000 --bind 0.0.0.0
```

Visit `http://localhost:3000`. All browser-facing links and assets are relative and work on GitHub Pages project paths.

## Checks (development only)

Node.js and npm are only required for browser tests, not for hosting.

```sh
npm ci
npm run check
npx playwright install chromium
npm test
```

- The dependency-free Python check validates local links, fragment IDs, page headings, font assets, and the downloadable ZIP.
- Playwright tests cover all six pages in both light and dark themes: automated axe accessibility checks, overflow at 320/390/768/1440 pixels, keyboard navigation, mobile navigation, prompts, offline quiz behavior, and starter downloads.
- Theme-specific tests verify persistence across navigation/reload, system preference updates, cross-tab synchronization, blocked storage, invalid legacy preferences, and initialization before styles load.
- A production artifact test verifies versioned assets and project-subpath navigation without failed asset requests.
- A system Chromium binary can be selected with `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.

After editing the sample study page, rebuild its downloadable ZIP:

```sh
python3 scripts/package_starter.py
npm run check
```

The ZIP contains `index.html` at its root, includes no external runtime dependencies, and is suitable for testing the local ZIP workflow. Study content is illustrative and should be checked against a trusted curriculum source before exam use.


## Themes

The navigation's sun/moon switch is available on every page. The initial theme follows the operating system unless `localStorage["psyren-theme"]` contains a valid explicit `light` or `dark` preference. A manual choice persists across pages and tabs. If browser storage is blocked, the toggle still works for the current page. Without JavaScript, content remains readable in light mode and the nonfunctional switch stays hidden.

The offline study starter embeds the same theme CSS and JavaScript instead of loading external files. `scripts/package_starter.py` keeps those copies synchronized and rebuilds its ZIP.

## Versioned production deployment

The existing Pages source is **Deploy from a branch → main → / (root)**. Keep that source for this repository; merging to main triggers GitHub's existing Pages build. No custom workflow or new deployment permissions are needed.

After editing shared CSS or JavaScript, run `npm run version:assets` before committing. `scripts/version_assets.py` fingerprints the shared files, updates their query strings across the public HTML pages, and writes `version.json`. The static check fails if these references are stale.

For an optional public-files-only deployment artifact, run:

```sh
npm run build
python3 -m http.server 3000 --bind 0.0.0.0 --directory site-dist
```

`scripts/build_site.py` recreates the ignored `site-dist/` folder. Each root HTML page gets commit-versioned stylesheet/script URLs and a `psyren-build` meta tag. The artifact’s `version.json` records the release, commit, and build time; the root manifest records the release and asset fingerprint. The footer identifies this design as **Psyren 2.1 · Light & dark**, making an old document easier to distinguish from the current release.

Versioned assets prevent an old CSS/JavaScript cache from being reused by new HTML. They cannot forcibly replace an already-open tab's cached HTML; reload or open a new tab if an old document remains visible.
