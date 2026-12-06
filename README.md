# Oren’s portfolio · First implementation iteration

The first usable output is the static local preview with English, Kazakh, and Russian pages. English is the initial default. The site has one shared design with no framework, remote assets, analytics, or database.

## Run locally

Use Node.js 20 or later with npm. From this folder:

```powershell
npm.cmd start
```

Open http://127.0.0.1:4173/. Use Ctrl+C to stop. On macOS or Linux use `npm start`. Run `npm run build` to regenerate `dist/` and `npm run check` for the automated smoke checks. Windows PowerShell can use `npm.cmd` for either command.

## Structure

| Path | Purpose |
|---|---|
| src/content/{en,kk,ru}.json | Localized copy and metadata |
| src/config.mjs | Default locale, stable anchors, stacks and public contact destinations |
| src/render.mjs | Shared semantic markup |
| src/style.css, src/site.js | Styling and section-aware navigation |
| scripts/{build,serve,check}.mjs | Static generation, loopback preview, and smoke verification |
| package.json, vercel.json | Local commands and future static hosting settings |
| AGENTS.md, TRACEABILITY.md | Project conventions, acceptance criteria, and evidence status |

## Content and hosting

The five descriptions summarize only Oren’s supplied titles and technologies. Completion status remains unverified. No map, certificate, photographs, or private academic materials are included. The initial artwork is original CSS decoration. Review the translations and institutional spelling with Oren.

**DEV-01** records the assignment’s InfinityFree requirement and the intention to use Vercel Hobby for free static hosting. An exception request and approval are unverified. This iteration is local only.

## Evidence

Save the complete implementation prompt and response together as **AI-IMP-01**, separate from public files. Keep private evidence outside the repository or in its ignored `.evidence/` directory. For a restorable source snapshot, copy the complete project folder including hidden `.git`, or run `git bundle create ../oren-iteration-1.bundle main` from this repo. Record `git rev-parse HEAD` with the exchange and any screenshots.

Capture representative desktop and mobile screenshots and a short keyboard/language-switching walkthrough. Record the locale, viewport/device, browser version, date, actual observation, and commit. Smart Campus loaded and is linked locally. Stockroom showed a hosting wake-up page and remains unlinked. Recheck both before publication.

## Redesign iteration

The light blue layout uses deep navy and teal accents. The original profile artwork uses CSS layers and shows Oren's name and program. Education uses split cards and a course list. The project grid has two wider introductory cards, followed by three compact cards. A separate technology section groups text badges by purpose, the achievement sits in a navy band, and contact links include GitLab.

The source for the profile artwork and badges is `src/style.css` and the shared page renderer. No third-party icons, logos, photographs, fonts, or artwork are bundled. Technology names are plain text. Arrow characters are ordinary text glyphs hidden from assistive technology when decorative. No external asset attribution is required.

The visually inspected [portfolio reference](https://software-engineering-tsiss.vercel.app/#about) informed the general emphasis on typography, a profile area, and cards. Its assets, copy, and code are not part of this project. See TRACEABILITY.md for actual results and the scope of the no-script fallback.

## Review fixes

Current results and pending checks are recorded in [VERIFICATION.md](VERIFICATION.md). Keep locale keys aligned with `src/config.mjs`. The build rejects unexpected items in `dist/` without deleting them. Inspect and move any unrelated file before rebuilding.

## Final local review and later release

See [VERIFICATION.md](VERIFICATION.md), [ACCEPTANCE.md](ACCEPTANCE.md), and the unfilled [participant test script](PARTICIPANT-TEST.md). Section-aware language switching requires JavaScript because the static pages cannot pass the active section to the target locale. JavaScript-free language links open the equivalent locale at its top; section anchors and the native menu still work. A duplicate static selector for every section was deferred to keep navigation and maintenance simple.

After Oren authorizes release and the hosting deviation is resolved for submission, run `npm.cmd run check` from a clean review commit. For a later Vercel Hobby release, use the existing `vercel.json` with `npm run build` and publish only `dist/`; no secrets or private evidence are required. Verify the hosted HTTPS URL, locale routes, anchors, narrow menu, and privacy boundaries, then record the result and URL. [Vercel Hobby](https://vercel.com/docs/plans/hobby) · [Vercel deployments](https://vercel.com/docs/deployments).

## Current local redesign

From the repository on Windows, run `npm.cmd start` and open http://127.0.0.1:4173/. Routes are `/en/`, `/kk/`, `/ru/` and `/ja/`; the root opens English. The template renders complete HTML for each locale. Project filters, focus-aware language switching, copy email, progress and motion are progressive enhancements. Without JavaScript, all projects, native navigation, and email remain available; language links use the locale top. Only a visitor's chosen reduced-motion preference is saved in the browser.

`src/config.mjs` is shared by the renderer, build and preview. The static deployment remains limited to `dist/`. See [ASSET-CREDITS.md](ASSET-CREDITS.md) for imported assets, [ACCEPTANCE.md](ACCEPTANCE.md) for the new criteria, and [VERIFICATION.md](VERIFICATION.md) for observed local checks. Vercel remains the documented deviation from InfinityFree. This redesign awaits local review before any push or deployment.
