# Portrait layout contract

Artboards are independent screens, never landscape crops. Reference frame 390×844 CSS px; runtime viewports 320×640, 390×844, 412×915, 430×932 and 768×1024. Content scrolls; scene images preserve proportions; safe-area values have zero fallbacks; controls target at least 44×44 px. Narrow screens expose synchronized native object buttons, without forced orientation or shrink-to-fit.

| IDs | Contract |
|---|---|
| S01–S03 | Welcome, four companion choices, three grade bands; no personal identity. |
| S04–S08 | World map, four canonical places, region scenes and session-only visit state. |
| S09–S10 | Full dialogue and optional local voice; canonical object controls (16 ids). |
| S11–S12 | Six existing adapter selectors (G03 default), fictional graph and ordered nodes. |
| S13–S15 | Session collection/journal and adult settings/reset; zero approved learning catalog. |

Contracts validate against `ux03-model.ts` and `ux02-scenes.ts`. Chromium references are not physical device or screen-reader certification.
