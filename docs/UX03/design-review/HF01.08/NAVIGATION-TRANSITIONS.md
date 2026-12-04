# HF01.08 — Navigation and transitions

The canonical `ux03-model.ts` reducer owns screen and progress state. Browser history and refresh are browser behavior, separate from in-game Back. Heading focus is restored after screen transitions; `go()` stops local narration and clears transient confirmation/object focus. The only animation is decorative CSS entry, 350 ms; reduced-motion disables it. Every control below is an implemented action or an explicitly state-only selection. No pause/resume state exists.

| Screen | Action / guard | Destination or effect |
|---|---|---|
| S01 | START | S02 |
| S02 | COMPANION(valid id) | Select companion in canonical state; remain S02 |
| S02 | GRADE_PAGE / BACK | S03 / S01 |
| S03 | GRADE(valid band) | Select band, clear region/chapter; remain S03 |
| S03 | MAP(grade required) / BACK | S04 / S02 or S04 if already graded |
| S04 | PLACE(known topic) | Matching region S05–S08, set region |
| S04 | GAMES / COLLECTION / JOURNAL | S11 / S13 / S14 if grade exists; otherwise S03 |
| S04 | GRADE_PAGE | S03 |
| S05–S08 | STORY(current region) | S09 page 1 |
| S05–S08 | GAMES | S11 if grade exists; otherwise S03 |
| S08 | ROUTE(lower-secondary only) | S12; all other grades ignore action |
| S09 | CHAPTER | Stay S09 page 2 |
| S09 | DIALOGUE_REPLAY | Stay S09 page 1 |
| S09 | DIALOGUE_SKIP / OBSERVE(valid region) | S10, preserve region/session |
| S09 | BACK | Current region, chapter reset |
| S10 | INSPECT(canonical id) | Update session discovery only; remain S10 |
| S10 | REPLAY | Clear current scene discovery only; remain S10 |
| S10 | JOURNAL / BACK | S14 / S09 |
| S11 | G01–G06 selector | Select existing adapter; stay S11 |
| S11 | GAME_DONE(valid, new id) | Record session adapter; stay S11 |
| S11 | adapter Back | S04 |
| S12 | node selection / check / backtrack | Local fictional route state; canonical ROUTE_DONE on success |
| S12 | JOURNAL / BACK | S14 / region |
| S13 | MAP | S04 |
| S14 | MAP / COLLECTION | S04 / S13 |
| Any screen | ADULT | S15 |
| S15 | canvas/voice/offline settings | Actual setting/status; no lesson approval or progress fabrication |
| S15 | RESET | S01 only after explicit confirmation |
| Browser | Back / refresh | Browser history/reload; not mapped to reducer BACK or reset |

The task does not claim pause, automatic resume or guaranteed saved state. Invalid model actions are no-ops.
