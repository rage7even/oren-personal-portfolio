# Acceptance traceability · Final local review

Baseline v0.2 plus AC-25 from the redesign. See [VERIFICATION.md](VERIFICATION.md) for dates, commits, environments, commands and evidence. Historical checks are identified by V IDs or exchange IDs. Local samples cover only the listed scope.

| Criterion | Requirement or story | Test | Actual result |
|---|---|---|---|
| AC-01 | FR-01 / US-01 | Read all locale profile sections against the supplied facts. | Partial. Profile sections and local metadata rendered (R-03/04). Oren's authoritative claim review: Not executed. |
| AC-02 | FR-03 / US-02 | Switch locales at named sections and after focus moves. | Sampled pass (V-03/04, R-14). Full section/language/input matrix: Not executed. |
| AC-03 | FR-02 / US-02 | Check every locale inventory and rendered UI for omissions. | Inventory and selected rendered text passed (R-03–09). Fluent translation and full accessible-label review: Not executed. |
| AC-04 | NFR-01 / US-03 | Check clipping and overflow at target sizes. | Prior redesign sampled all three locales at five widths. Current narrow browser sample had no horizontal overflow with scripts blocked (R-15). Full current viewport/landscape matrix: Not executed. |
| AC-05 | NFR-03 / US-04 | Walk focus, menu, and language controls with a keyboard. | Sampled pass (V-02, R-13/14). Full site walk: Not executed. |
| AC-06 | NFR-03 / US-04 | Inspect page language, headings, names, contrast and 200% text resize. | Language and selected labels verified locally (R-03/04, AI-REVIEW-01); review measured sample contrast. Full AA and resize checks: Not executed. |
| AC-07 | FR-05 / US-05 | Compare project cards and destinations to reviewed owner records. | Partial. Five cards and published link rule checked (R-08/09, R-16/17). Owner verification remains private and is Not executed. |
| AC-08 | FR-06 / US-06 | Compare learning copy and assessment qualifications across locales. | Local Software Engineering note passed (R-06). Initial browser/review confirmed Networks completed and DevOps/Cybersecurity pending (AI-REVIEW-01). Final owner wording sign-off: Not executed. |
| AC-09 | FR-08 / US-07 | Inspect contact labels and exact destinations; exercise mail handler without sending. | Configured links and labels passed in all locales (R-05). External profiles/mail handler: Not executed. |
| AC-10 | FR-09, NFR-04 / US-08 | Inventory public files and inspect private-path isolation. | Pass for local output (R-12); no images to license. Hosted check: Not executed. |
| AC-11 | US-09 | Compare preserved exchanges to original chat and link decisions. | Six earlier prompt/final-reply pairs verified or recovered verbatim. AI-LOCAL-01 and draft dispositions also saved privately. Oren's final dispositions: Not executed. |
| AC-12 | US-09 | Compare register statuses to evidence. | Entries tied to observed checks; planned checks and participant results remain unexecuted. |
| AC-13 | FR-04, NFR-02 / US-03 | Navigate from each section to each other and count actions. | Menu and sampled links worked (V-02/04/05, R-13/15). Full section-pair count: Not executed. |
| AC-14 | FR-07, FR-12 / US-10 | Compare activities and team attribution to source. | Activities section present (R-04); prior review saw team attribution. Owner wording review: Not executed. |
| AC-15 | FR-10 / US-08 | Inspect public output for certificate link or entry. | Confirmation of current absence via six-file output and review of rendered sections. Certificate details/publication approval: Not executed. |
| AC-16 | FR-11 / US-08 | Inspect public output for a school map. | Confirmation of current omission via rendered sources and outbound rules. Location verification: Not executed. |
| AC-17 | FR-13 / US-11 | Compare localized privacy notes and behavior. | Local statements and assets checked (R-07). Deployed configuration and behavior: Not executed. |
| AC-18 | FR-14 / US-02 | Inspect titles and descriptions for each locale URL. | Pass locally (R-03). |
| AC-19 | NFR-05 / US-08 | Check deployed HTTPS, secrets and third-party requests. | Local output contains only first-party resources (R-07/12). Prior selected secret scan reported no matches; deployed HTTPS checks: Not executed. |
| AC-20 | NFR-06 / US-03 | Run three uncached mobile Lighthouse measurements per locale. | Not executed. |
| AC-21 | NFR-07 / US-09 | Trace shared and locale changes, reorder entries, and remove a key in a temporary copy. | Reordered keys were equivalent and missing course key was detected (R-10). |
| AC-22 | NFR-08 / US-03 | Run required real-device/browser matrix. | Not executed. Browser override samples use a single Windows Chromium in-app browser. |
| AC-23 | NFR-09 / US-05 | Audit every public claim and asset across locales. | Not executed as a complete owner audit. Source structure and localized notes were checked (R-04/06/08). |
| AC-24 | NFR-10 / US-05 | Block outbound services and exercise the whole core flow. | Full blocked-service flow: Not executed. Local asset isolation and script-free sample are separate observations (R-07/15). Demo results dated in R-16/17. |
| AC-25 | FR-15 / US-12 | Check localized skills categories and text badges for all routes. | Pass locally. Three localized categories, 18 text badges per locale, no proficiency scores (R-08 and smoke checks). |
