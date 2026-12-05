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
