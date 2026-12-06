# v0.2 traceability · Iteration 1

The v0.2 acceptance criteria remain the baseline. FR-05's confirmed status check remains open for every card. US-09 evidence and private records sit outside the static build.

| IDs | Implementation and verification |
|---|---|
| FR-01, FR-06 / US-01, US-06 / AC-01, AC-08 | Profile, selected courses, Networks completed, and DevOps/Cybersecurity finals pending. Oren’s wording review: Not executed. |
| FR-02, FR-03, FR-14 / US-02 / AC-02, AC-03, AC-18 | Three locale files and pages, active-language links, section anchors and localized metadata. Automated inventory, generated routes and metadata checks. Human translation review and full cross-language interaction matrix: Not executed. |
| FR-04, NFR-01, NFR-02 / US-03 / AC-04, AC-13 | Persistent navigation and a compact-screen menu. Full viewport and section-pair matrix: Not executed. |
| NFR-03 / US-04 / AC-05, AC-06 | Landmarks, skip link, native controls, focus styling, page language and reduced-motion styling. Full keyboard, contrast, zoom and assistive-technology review: Not executed. |
| FR-05, NFR-09 / US-05 / AC-07, AC-23 | Five individual project cards with supplied facts. Automated card count, inclusion of the Smart Campus demo and exclusion of Stockroom. Owner verification of project descriptions, status and all translations: Not executed. |
| FR-07, FR-12 / US-10 / AC-14 | Team placement and three supplied extracurricular activities. Owner copy review: Not executed. |
| FR-08 / US-07 / AC-09 | Automated check for supplied GitHub, LinkedIn and mailto destinations in all pages. External profile availability and mail client behavior: Not executed. |
| FR-09–FR-11, NFR-04, NFR-05 / US-08 / AC-10, AC-15, AC-16, AC-19 | Optional media, credential and map omitted. Smoke checks cover absence of image, frame and form markup and local route isolation. Full privacy audit, HTTPS and deployment verification: Not executed. |
| FR-13 / US-11 / AC-17 | Localized privacy notes disclose that the host may process connection information. Review against final configuration and deployed behavior: Not executed. |
| NFR-06, NFR-08 / US-03 / AC-20, AC-22 | Lighthouse runs and the full real-device/browser matrix: Not executed. |
| NFR-07 / US-09 / AC-21 | One renderer, three locale inventories, English instructions and a translation shape check. Deliberate missing-entry exercise: Not executed. |
| NFR-10 / US-05 / AC-24 | Local assets and content, with external destinations available only by link. Browser exercise with external requests blocked: Not executed. |
| US-09 / AC-11, AC-12 | Initial exchange designated AI-IMP-01. Full evidence audit: Not executed. |

## Demo availability observations

On December 5, 2026, the web lookup reported both URLs inaccessible to the tool. A follow-up using `curl.exe -ILsS --max-time 12 <URL>` failed to connect to port 443 for each (curl error 7). A separate browser check produced these results:

- Smart Campus: the app opened and displayed its heading and room filters. The URL is included in the local portfolio. Demo workflow tests were not executed. https://smart-campus-room-av-6i35.bolt.host
- Stockroom: the host displayed “Service waking up” on repeated inspection. The app itself was not observed, so availability is unverified and the link is withheld. https://stockroom-3494.onrender.com/

## Local browser observations

The in-app browser reached `/kk/#projects` by clicking from English Projects and `/ru/#projects` by pressing Enter from Kazakh Projects. At a 375 × 812 viewport override (360 CSS pixels of document client width), Enter opened the mobile menu, reached English Contact, and switched to `/kk/#contact`. The document width matched scroll width in these narrow Contact samples. These observations provide partial evidence for AC-02, AC-04, AC-05 and AC-13. Full accessibility, responsive and browser matrices remain open.

## Redesign verification · December 5, 2026

| Trace | Observed result |
|---|---|
| **FR-15 / US-12 / AC-25** | New requirement for a localized Skills & Technologies section. As a reviewer, I want to see tools relevant to Oren's projects and profiles. Given a locale, when I open Skills, then I see three localized categories and plain-text tool names from the supplied stacks and profiles, with no proficiency ratings. Local smoke checks passed for all language routes. |
| **FR-08 / US-07 / AC-09** | Contact includes the supplied GitLab destination in all locale pages. The smoke check verifies the rendered URL. External account availability and mail client behavior were not checked in this iteration. |
| **FR-02, FR-14 / AC-03, AC-18** | Locale inventory shape, language identifiers, route response, and distinct metadata passed. Translation quality and official terminology still require Oren's review. |
| **FR-03, FR-04, NFR-01–NFR-03 / AC-02, AC-04–AC-06, AC-13** | In-app browser on Windows, user agent Chrome/158.0.0.0. With viewport overrides of 1440 × 900, 1024 × 768, 768 × 900, 375 × 812, and 320 × 720, all three locales had no measured page or main heading overflow. The Kazakh Interests heading was also visually inspected at 375 × 812 and broke between words. A desktop overflow found in the first pass was fixed by putting the heading on a full-width row. |
| **FR-03, FR-04, NFR-03 / AC-02, AC-05, AC-13** | At 1440 × 900, Tab from the brand showed a 3 px focus outline on About, and EN → KK → RU retained Projects via keyboard and pointer. At 375 × 812, Enter on menu links reached Skills and Contact, and RU → EN retained Skills and EN → KK retained Contact. Escape closed the Kazakh mobile menu and restored a visible 3 px focus outline to its summary. |
| **FR-02, FR-04, NFR-10 / AC-03, AC-13, AC-24** | In an alternate local preview with a policy blocking JavaScript, the 375 × 812 mobile menu and Skills anchor worked, Skills was visible, and the Kazakh link opened the server-rendered Kazakh page. Without scripting, language links open the locale page at the top. |
| **NFR-04, NFR-07 / AC-10, AC-21** | Private evidence remains in ignored `.evidence/`. Static smoke checks passed for private-path isolation, shared rendering, translation inventory, project cards, and destination rules. |
| **NFR-03, NFR-05, NFR-06, NFR-08 / AC-06, AC-19, AC-20, AC-22** | Full accessibility review (including contrast measurements, text zoom and assistive technology), a real-device or multi-browser matrix, reduced-motion preference emulation, Lighthouse and deployed HTTPS checks were not executed. Optional transitions are scoped to `prefers-reduced-motion: no-preference`. |
| **US-09 / AC-11, AC-12** | AI-REDESIGN-01 preserves the exact prompt and complete final reply beside AI-IMP-01. The private evidence archive was excluded from the commit and public build. |

Commands used: `npm.cmd run check` (build, JavaScript syntax, local HTTP and assertions), `node scripts/serve.mjs` (browser preview), `git fsck --full` (copied history), and `git diff --cached --check` (staged changes). The test-only no-script preview used the same local server with a `script-src 'none'` response header on a separate loopback port. No deployment was performed. DEV-01 remains open. The TSIS specifies InfinityFree and Oren intends to use Vercel Hobby. No exception request or approval is documented.

Current check results are consolidated in [VERIFICATION.md](VERIFICATION.md). This document retains the historical traceability record.

## Hosted traceability · 2026-12-05

See [VERIFICATION.md](VERIFICATION.md) for actual hosted checks, evidence and limits. Local-only and planned tests above retain their original status.

- AC-02, AC-04, AC-05, AC-13: hosted section navigation, keyboard switching and layout sampled at desktop and narrow widths (H-02–04). The rapid-transition observation remains open.
- AC-03, AC-08, AC-17, AC-18 and AC-25: localized content, education, privacy, titles and Skills were seen on the hosted routes (H-01/H-07). Provider settings and full translation review remain open.
- AC-07, AC-09, AC-24: profile and project destination observations in H-05/H-06. LinkedIn profile remains unverified; no email or signed-in demo workflow. Stockroom link verified locally only (L-H01).
- AC-10, AC-19: the public site loaded over HTTPS and the sampled private route returned 404 (H-01/H-07). Exhaustive deployment artifact and hosted privacy audits are untested.
- AC-11/12: AI-HOST-01 records this exchange. Teacher evidence and final dispositions remain pending. H-08 separates independently verified GitHub status from owner-reported production attribution.

## Stockroom release traceability · 2026-12-05

AC-02/04: sampled hosted Projects locale switching and layouts (S-04). AC-07/24: all three public Stockroom links now point to the supplied demo, and activating the Russian link reached its landing page (S-04–05). AC-10/19: the six public HTTPS files matched the release output; this is a file comparison, not an exhaustive hosted security audit (S-01–03). AC-11/12: AI-RELEASE-01 records this separate release exchange. No teacher or participant evidence was supplied. See [VERIFICATION.md](VERIFICATION.md).

## Graphite local redesign · 2026-12-06

FR-16/AC-26–27: Japanese and the compact locale selector (G-01–03, G-07). FR-17/AC-28: project filters (G-04). FR-18/AC-29: copy email and fallback (G-05/G-07). FR-19/AC-32: supplied identity, project roles, taxonomy and images (G-01/G-02). FR-20/AC-34: active section and reading progress (G-03/G-09). NFR-11/AC-30–31: optional motion and plain HTML fallback (G-06/G-07). NFR-12/AC-33: static inventory and local size/transfer checks (G-01/G-08). Existing scopes and outcomes retain their original dates. See [VERIFICATION.md](VERIFICATION.md).

## Education photo update — December 6, 2026

- FR-01 / AC-01: added the owner-confirmed Dostyq School stage, Grade 11 and UNT preparation. The existing Kalpe and current KBTU entries remain in chronological order.
- FR-02, FR-09 / AC-03, AC-10, AC-23: added three supplied building images, localized alt text and a localized illustration label for Kalpe. The asset credits document provenance limits. Local route and output checks include the three image files.
- NFR-01 / AC-04: inspected the three-card layout at a desktop viewport of 1440 × 1000 and a narrow viewport of 390 × 844 in the in-app browser. The monitored views had no horizontal overflow. The narrow check used an emulated viewport.

## Technology marks and spoken languages · 2026-12-06

FR-15 / US-12 / AC-25: the four locale pages retain the established skill categories and visible tool names, with decorative local logos in the Skills and project stacks where available. Terraform and Ansible remain under Currently Learning. FR-02 / AC-03: the self-assessed spoken-language cards use localized names and remain separate from the four-locale navigation. NFR-01 / AC-04: both themes were checked at desktop and 320 px. NFR-07 / AC-21: shared tech marks and keyed spoken copy passed the local check. See T-01–T-03 in [VERIFICATION.md](VERIFICATION.md).

## Samsung Innovation Campus certificate · 2026-12-06

FR-02 / AC-03 and NFR-01 / AC-04: localized certificate summary, date display and action across four locales. FR-11 / AC-15: the achievement section retains the Agentic Football Cup photo and team placement alongside the credential. NFR-10 / AC-24: the program logo is local and the full certificate remains accessible by outbound link on the issuer site. See C-01–C-03 in [VERIFICATION.md](VERIFICATION.md).
