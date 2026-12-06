# Portfolio verification register

Use this register for current results. The earlier detailed entries in TRACEABILITY.md remain historical evidence. Dates use Oren's local time.

| Date | Commit | Check ID, type and environment | Observed result | Evidence reference |
|---|---|---|---|---|
| 2026-12-05 | 9d14292f822cb63b83a66af63f777ca328799743 | Initial build and selected local browser interactions | Automated build and route checks passed. Sampled Projects and Contact switches maintained anchors. | AI-IMP-01; historical TRACEABILITY.md |
| 2026-12-05 | ade8359803112b5bb369a91c0bbf915096742ced | Redesign build and Windows Chromium samples | Build and smoke checks passed. Three locales and five viewport widths sampled. The subsequent independent review found the two issues below. | AI-REDESIGN-01; historical TRACEABILITY.md |
| 2026-12-05 | ade8359803112b5bb369a91c0bbf915096742ced | Independent review; Node.js 24.13.1 and Windows Chromium 158 | Read-only smoke checks passed. At 320 × 720, an open mobile menu obscured language focus, and a Tab from the demo to Contact led to a stale language destination. | AI-REVIEW-01, findings 1–2 |
| 2026-12-05 | 67c19c890203f7b507498ed3490567d092afba56 | V-01 automated; PowerShell, Windows, Node.js 24.13.1 | `npm.cmd run check` passed. Included build, JavaScript syntax, route checks, asset/locale/links checks, localized key reordering and missing-key checks, and a temporary unexpected-file fixture. The guard blocked the fixture entry without modifying it. | `scripts/check.mjs`; AI-FIX-01 |
| 2026-12-05 | 67c19c890203f7b507498ed3490567d092afba56 | V-02 browser; Windows in-app Chromium 158.0.0.0, 320 × 720 and 375 × 812 overrides | Open panel was below language links. Tab from the final menu item focused English and closed the panel. Shift+Tab moved back to the summary; reverse exit to the brand closed the panel. Escape restored focus to the summary. Sampled focus outline was 3 px; keyboard activation of Education also closed the menu. | AI-REVIEW-01 finding 1; AI-FIX-01; AC-02, AC-05 |
| 2026-12-05 | 67c19c890203f7b507498ed3490567d092afba56 | V-03 browser; same browser, 320 × 720 | From English Projects, Tab from Smart Campus demo focused GitHub in Contact. The Kazakh link opened `/kk/#contact`; its heading was visible below the sticky header. | AI-REVIEW-01 finding 2; AI-FIX-01; AC-02 |
| 2026-12-05 | 67c19c890203f7b507498ed3490567d092afba56 | V-04 browser; same browser, 320 × 720, 375 × 812, 1440 × 900, 768 × 480 overrides | Direct Interests, Skills, Projects and Education URLs and their linked locale switches (KK→RU, RU→EN, EN→KK, KK→RU) preserved the anchors. Headings stayed below the header and there was no horizontal page overflow in those samples. | AI-FIX-01; AC-02, AC-04, AC-13 |
| 2026-12-05 | 67c19c890203f7b507498ed3490567d092afba56 | V-05 browser without scripting; same browser at 320 × 720; loopback response header `script-src 'none'` | Direct Russian Skills and native menu anchor navigation worked. Open panel stayed below the language row when Tab focused English. The native menu does not dismiss automatically on focus leaving, and switching languages opens the target locale at its top. | AI-FIX-01; AC-05, AC-13, AC-24 |
| 2026-12-05 | 67c19c890203f7b507498ed3490567d092afba56 | V-06 browser content; same browser, all locales | Education displayed the localized Software Engineering portfolio note without a grade or completion claim; Projects displayed the localized pending-status notice. | AI-FIX-01; AC-07, AC-08 |

Pending: Oren's project status and translation review, official names and pending-assessment wording, complete accessibility and assistive-technology review, 200% text zoom, reduced-motion emulation, real-device and cross-browser coverage, Lighthouse and hosted HTTPS/privacy checks. No actual observation has been recorded for these checks in this iteration.

Teacher supervision and hosting deviation DEV-01: pending evidence. The assignment specifies InfinityFree and Vercel Hobby is intended. No checkpoint date, feedback, exception request, approval, or deployment is documented.

## Final local review · 2026-12-05

Tested site commit: `486def61934fb9e4c0675792b1f7651f917c5cef`. Evidence exchange: AI-LOCAL-01. **A** = Windows PowerShell and Node.js 24.13.1, `npm.cmd run check`. **I** = read-only Node inspection of the rebuilt `dist/`. **B** = Windows in-app Chromium (Chrome 158.0.0.0), loopback preview from `scripts/serve.mjs`; desktop override 1440 × 900 and narrow override 320 × 720 where noted. **E** = the same browser visiting the supplied external URL directly on December 5, 2026 (Oren's local date). These are 17 distinct executed checks, including two external observations with limited scope.

| Check | Environment | Actual result | Evidence |
|---|---|---|---|
| R-01 Build and JS syntax | A | Pass. Static generation and `node --check src/site.js` completed. | npm output, AI-LOCAL-01 |
| R-02 HTTP roots and assets | A | Pass. Four routes returned HTML and both first-party assets returned the expected content types. | `scripts/check.mjs` |
| R-03 Localized metadata | A, B desktop | Pass. English, Kazakh and Russian each had its own language identifier, title and description. | Locale inventories and browser DOM |
| R-04 Required section structure | I, B desktop | Pass. About, Education, Projects, Skills, Activities, Interests, Contact and Privacy present in each locale. | Exact rendered HTML and browser DOM |
| R-05 Contact markup | A, I, B desktop | Pass. GitHub, GitLab, LinkedIn and email appear in all locales and destinations match configuration. Account destinations and mail clients were not opened. | Browser DOM and HTTP assertions |
| R-06 Education note | I, B desktop | Pass. The localized Software Engineering learning-portfolio note is present in all three locales and states no grade or completed assessment. | Browser DOM |
| R-07 Privacy copy and local assets | I, B desktop | Pass for local scope. Localized statements present in all locales. HTML loads only local CSS and JS. Hosting behavior remains untested. | Browser DOM and output inspection |
| R-08 Projects and technology badges | A, B desktop | Pass. Five cards and 18 skills badges in each locale. | `scripts/check.mjs`; browser DOM |
| R-09 Public status notice | I, B desktop | Pass. Only the project intro remains in each locale. No completion claims were added. | Source diff and browser DOM |
| R-10 Keyed translations | A | Pass. Reordered entries produced identical output, and a missing course key was rejected. | `scripts/check.mjs` |
| R-11 Unexpected-file guard | A | Pass. A temporary unexpected file was rejected and remained unchanged during the check. | `scripts/check.mjs` |
| R-12 Exact output inventory | I, A | Pass. Four HTML documents and two local assets only. No private evidence or academic documents and no matching public references. Local private route checks returned 404. | Node listing and `scripts/check.mjs` |
| R-13 Narrow keyboard menu | B 320 × 720 | Pass. Tab from final menu item reached English with visible 3 px focus and closed menu. | Browser focus and disclosure state |
| R-14 Focus-aware language switching | B 320 × 720 | Pass. Tab from the Projects demo link moved into Contact. EN→KK→RU kept `#contact`. | Browser URL and link inspection |
| R-15 Script-free deep link and fallback | B 320 × 720, local CSP `script-src 'none'` | Direct Russian Skills heading cleared the sticky header. No horizontal page overflow. Language control opened `/en/` at the top as documented. | Browser geometry and URL |
| R-16 Smart Campus reachability | E | Availability checker, room filters and time inputs loaded. No booking workflow action was executed. Demo link remains in portfolio. | Browser AX tree; [Smart Campus](https://smart-campus-room-av-6i35.bolt.host/) |
| R-17 Stockroom reachability | E | Render's wake-up screen appeared first. On follow-up the Stockroom sign-in/demo landing page loaded. No sign-in or inventory action was executed. The link remains withheld pending Oren's publication decision. | Browser AX tree; [Stockroom](https://stockroom-3494.onrender.com/) |

Not executed in this iteration: participant tests, fluent-language review, official terminology/academic fact confirmation, full accessibility/assistive technology, 200% zoom and reduced-motion verification, real devices and other browsers, three-run Lighthouse scores, external contact/mail workflows, and hosted HTTPS/privacy checks. Prior observations remain above. DEV-01 is unchanged: Vercel Hobby is Oren's chosen deviation from the written InfinityFree requirement. No exception request, teacher approval, supervision checkpoint or deployment is documented.

## Hosted verification · 2026-12-05

Public target: [Oren's portfolio](https://oren-personal-portfolio.vercel.app/). Browser: Windows in-app Chromium, user agent Chrome 158.0.0.0. Viewport overrides were 1440 × 900, 320 × 720 and 375 × 812. These are hosted samples and do not replace the earlier local checks. Evidence exchange: AI-HOST-01.

| ID | Scope | Actual observation |
|---|---|---|
| H-01 | Production HTTPS and locale content | Root loaded over HTTPS. EN, KK and RU showed locale-specific titles, profile, education, five projects, Skills, Activities, Interests, Contact and localized privacy copy. Each displayed the four expected contact destinations, including mailto. |
| H-02 | Desktop navigation, 1440 × 900 | Desktop menu opened Projects; EN→KK preserved Projects. Education navigation and KK→RU preserved Education. Sampled headings cleared the sticky header, with no horizontal overflow. |
| H-03 | Narrow navigation, 320 × 720 and 375 × 812 | EN Projects demo-link Tab reached Contact and switched to RU Contact. The narrow menu opened Interests; switching RU→KK after the new fragment settled preserved Interests. The footer privacy link landed on KK Privacy. A rapid first attempt switched to KK Contact before the Interests route settled; the explicit-wait retest reached the intended section. |
| H-04 | Settled responsive samples | At both narrow widths, RU Contact, KK Interests and EN Education headings cleared the header with no measured horizontal overflow. The Kazakh Interests heading was visually inspected at narrow width and wrapped between words. |
| H-05 | Outbound destinations | GitHub and GitLab profile pages displayed Oren. LinkedIn reached an access challenge; the profile itself remains unverified. The mailto href matched; mail-client launch/send was not tested. |
| H-06 | External project destinations | The live site linked Smart Campus in all three locales; its availability checker loaded. Stockroom directly reached the branded sign-in/demo landing page in this run. No login, inventory action or booking workflow tested. The public portfolio still had no Stockroom link at inspection. |
| H-07 | Hosted privacy sample | Localized statements were visible. The hosted `/.evidence/` route returned the displayed Vercel 404 NOT_FOUND page. Provider-side logging/settings and exhaustive hosted file audit remain unverified. |
| H-08 | Release source | [GitHub commit](https://github.com/rage7even/oren-personal-portfolio/commit/e1b099af689a2814680125b506086267c67f95f6) confirmed `e1b099af689a2814680125b506086267c67f95f6` on main. [GitHub status](https://api.github.com/repos/rage7even/oren-personal-portfolio/commits/main/status) returned Vercel success for that SHA. The GitHub deployments API returned an empty list. The Vercel target redirected to sign-in; the public alias-to-SHA association remains independently unverified. Production Ready and its source are owner-reported. |
| L-H01 | Local Stockroom follow-up only | Windows PowerShell, Node.js 24.13.1, `npm.cmd run check`: passed. Local Chromium loaded each project section and found one visible Stockroom URL with a localized accessible name per locale. This change has not been pushed or deployed. |

The command-line GitHub and Vercel connection attempts failed from the shell; browser observations above were successful within the listed scope. No real-device, third-party participant, full accessibility, Lighthouse, cross-browser, signed-in demo, or exhaustive hosted privacy tests were executed. DEV-01 remains recorded: Vercel was used while the written requirement specifies InfinityFree. No exception request, approval or teacher checkpoint is documented.

## Stockroom release verification · 2026-12-05

Public HTTPS site: [Oren's portfolio](https://oren-personal-portfolio.vercel.app/). Tested release: `a290a9d09d4dcec1e0b3d4cf4a56cbcbf8e1cc56`. Evidence: AI-RELEASE-01. The documentation follow-up is local only and is separate from this release.

| ID | Environment and check | Observed result |
|---|---|---|
| S-01 | Git, PowerShell, live `git ls-remote` and non-force `git push` | Clean working tree. Release diff includes the Stockroom config line and three related documentation files. No private evidence or generated output was tracked. Live main was `e1b099af689a2814680125b506086267c67f95f6` before the fast-forward and `a290a9d09d4dcec1e0b3d4cf4a56cbcbf8e1cc56` afterward. |
| S-02 | Windows PowerShell, Node.js 24.13.1, `npm.cmd run check` | Passed build, JS syntax, four route smoke checks, translation bindings, unexpected-file guard, local script/style and private boundary assertions. |
| S-03 | Exact-SHA GitHub status API and PowerShell HTTPS | GitHub recorded [Vercel deployment success](https://api.github.com/repos/rage7even/oren-personal-portfolio/commits/a290a9d09d4dcec1e0b3d4cf4a56cbcbf8e1cc56/status). Public root, EN, KK, RU, JS and CSS all returned HTTP 200 and matched `dist/` from the tested SHA by SHA-256. The verification used the public build and status rather than a signed-in dashboard. |
| S-04 | Windows in-app Chromium, desktop 1440 × 900 and narrow 375 × 812 | EN and KK at desktop and RU at narrow each showed the localized Stockroom link on its Projects card, with the same expected href and no measured horizontal overflow. EN→KK (click) and KK→RU (keyboard) preserved `#projects`. |
| S-05 | Same browser, activated the RU Stockroom link | Reached the Stockroom sign-in/demo landing page at `https://stockroom-3494.onrender.com/#/`. The app added its own fragment to the configured URL. No sign-in, inventory change, or authenticated flow was exercised. |

No participant, real-device, teacher, accessibility conformance, or performance checks were executed for this release. Vercel was used while the written assignment specifies InfinityFree; no teacher approval or exception request is documented.

## Graphite redesign · local verification · 2026-12-06

Tested content and scripts are in the local redesign commit. No push or deployment was made. Historical hosted tests above still describe their respective releases. Evidence exchange: AI-DARK-01.

| ID | Environment/check | Actual result |
|---|---|---|
| G-01 | Windows PowerShell, Node.js 24.13.1, `npm.cmd run check` | Passed static generation and syntax, all five HTTP routes, four translation inventories and names, ownership and learning tool checks, image and icon assets, stable keyed reordering, unexpected-file guard, and private boundary tests. |
| G-02 | Windows in-app Chromium, viewport overrides 1440 × 900, 768 × 900, 390 × 844 and 320 × 720 | Sampled four locales at each size, confirmed names, selected language and Stockroom team labels. Only initial 320 px Kazakh Interests overflowed. Adjusted the small-screen heading size and retested all four at 320 × 720: no document or heading overflow. Inspected desktop portrait/hero and Japanese phone-size hero visually. |
| G-03 | In-app Chromium keyboard, narrow viewport | EN→JA retained Education, JA→RU retained Projects, RU→KK retained Contact. Native section menu worked. Escape closed the language disclosure and restored a visible 3 px outline to its summary. |
| G-04 | In-app Chromium, Japanese Projects, Enter | Networking 1, Data 1, DevOps/databases 2, Web/APIs 2, All 6. The selected filter reported its pressed state. There is no selectable empty category in current content. |
| G-05 | In-app Chromium, native and controlled local clipboard checks | Japanese success text appeared on the native write path. Browser clipboard read-back was not independently confirmed through the tool. A separate loopback test fixture captured the exact public address sent to the API and showed Japanese success. A deliberately rejected write showed the Russian failure message, with mailto intact. No email was sent. |
| G-06 | In-app Chromium with on-page control and loopback media fixtures | Reduce motion hid the canvas, removed hero animation and restored instant scroll; motion preference persisted between KK and JA. Controlled reduced-motion query disabled the toggle and motion. Controlled coarse-pointer query hid the canvas and prevented card lighting/tilt. No real touch device or OS preference was changed. |
| G-07 | In-app Chromium, loopback response policy blocking scripts | All six Japanese projects remained visible; enhance-only filters and copy were hidden. On the Russian narrow page, the native menus were mutually exclusive, and email fallback remained. The language link opened the target locale at the top. |
| G-08 | Node.js read-only output sizes and loopback fetches | 19 files. HTML + CSS + JS: 41,126–45,143 bytes raw, 11,988–12,989 bytes estimated gzip. Portrait 31,982 bytes; lazy award photo 169,274 bytes. Seven English HTML/CSS/JS/portrait loopback fetch sets gave a 4.875 ms median over six warm runs. This is a local transfer sample, not browser rendering time, FPS or hosted performance. |
| G-09 | In-app Chromium, desktop Projects | Canvas was visible on a fine pointer, a click on the Smart Campus card set lighting and a nonzero tilt, Projects was marked current and the reading-progress bar updated. Idle and hidden-tab cancellation are implemented; browser frame and lifecycle profiling remain untested. |

Not executed: physical-device and other-browser checks, fluent-language review, participant tests, Lighthouse, exhaustive accessibility, or hosted tests for this redesign. DEV-01 still records Vercel in place of the written InfinityFree requirement. No teacher approval, checkpoint or exception request is evidenced.

## Technology marks and spoken languages · local verification · 2026-12-06

Evidence: AI-STACK-01. The tested files were committed locally after verification.

| ID | Environment and check | Observed result |
|---|---|---|
| T-01 | Windows PowerShell, Node.js 24.13.1, `npm.cmd run check` | Passed the static build, syntax check, five routes, locale shape and key reordering, decorative technology markup, learning-group membership, three spoken cards, Japanese locale link, allowlisted assets and private output boundary. |
| T-02 | Windows in-app Chromium, 320 × 720 and 1440 × 980 viewport overrides | English, Kazakh, Russian and Japanese in both themes (16 views). Measured zero horizontal document overflow and no clipped or overflowing Skills or Spoken Languages label boxes. Document client widths were 305 and 1425 CSS px with the scrollbar. Inspected all three localized spoken names and levels in each locale. |
| T-03 | Same browser, English desktop and Kazakh narrow | All 18 logos loaded in the visible English desktop grid in each theme. Captured matched `tech-stack-dark.jpg` and `tech-stack-light.jpg`. The narrow Kazakh capture `spoken-languages-narrow.jpg` shows all three cards below the sticky header. |

Physical-device, other-browser, participant, hosted, and native-speaker checks were not executed.

## Samsung Innovation Campus certificate · local verification · 2026-12-06

Evidence exchange: AI-CERT-01. The Achievements changes were verified locally before commit.

| ID | Environment and check | Observed result |
|---|---|---|
| C-01 | Windows in-app Chromium, read-only visit to the [issuer page](https://certificates.samsung-campus.kz/60a25176-e647-4492-b74b-4620499d7485#acc.nhf71Qwk) | The page loaded and displayed the official title, Oren Yerkinbek, Samsung Electronics Central Eurasia, June 18, 2026, and the course learning objectives. No sign-in or credential-verification action was taken. |
| C-02 | Windows PowerShell, `npm.cmd run check` | Passed the local build and syntax check, five routes, locale parity, the certificate details and destination, the competition placement and photo markup, asset serving, and the private output guard. |
| C-03 | Windows in-app Chromium, 1440 × 980 and 320 × 720 viewport overrides | All four locales in both themes showed their date and action formats. The cards were alongside each other on desktop and stacked at 320 px. No measured document or certificate-card horizontal overflow in any of the 16 views. After adjusting the logo backing, inspected English desktop and checked the logo at 320 px in Kazakh in both themes. Saved `achievements-dark.jpg` and `achievements-light.jpg`, with both achievements visible. |

Physical-device, external-participant, and deployed portfolio checks were not executed for this change.
