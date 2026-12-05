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
