# Psyren — Website & Learning Hub

A redesigned, local-first Android app website with an ivory-and-violet visual system, AI-generated editorial artwork, actual app screenshots, and a practical **How to Use Psyren** learning hub.

## Pages

- `index.html` — Product overview, interactive app tour, workflows, supported formats, privacy introduction, and FAQs.
- `how-to-use.html` — Seven organized guides: getting started, external AI → HTML, Web App Viewer, study organization, online URLs, Markdown/plain text, and more tools. Includes diagrams, topic-specific copyable prompts, downloadable starters, and troubleshooting.
- `privacy.html`, `terms.html`, `data-deletion.html` — Existing legal document content preserved, with updated shared navigation and styling.
- `assets/examples/index.html` — A self-contained photosynthesis study-page example with inline SVG diagrams, a conceptual graph, and a five-question quiz.

## Architecture

Production is **static HTML, CSS, and vanilla JavaScript**. There is no framework runtime, backend, database, login, or required production build. Deploy the repository directly to GitHub Pages, including `.nojekyll`.

- `site.css` — Shared visual system, layouts, responsive rules, and locally hosted fonts.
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
- Playwright tests cover six pages, automated axe accessibility checks, overflow at 320/390/768/1440 pixels, preview tab keyboard behavior, mobile navigation, prompt switching/copy feedback, offline quiz behavior, and starter downloads.
- A system Chromium binary can be selected with `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.

After editing the sample study page, rebuild its downloadable ZIP:

```sh
python3 scripts/package_starter.py
npm run check
```

The ZIP contains `index.html` at its root, includes no external runtime dependencies, and is suitable for testing the local ZIP workflow. Study content is illustrative and should be checked against a trusted curriculum source before exam use.
