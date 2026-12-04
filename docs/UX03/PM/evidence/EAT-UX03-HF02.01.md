# HF02.01 acceptance evidence — integrated source candidate

- **Issue:** [#28](https://github.com/tranngochien89/em-an-toan/issues/28)
- **Role:** ART · P0
- **HF01 input baseline:** `d2a22def4881177acf67f2b4193c9dbaf6bcc1a2` (`feature/ux03-hf01-final-local`)
- **Source task branch:** `feature/ux03-hf02-01-character-bible`
- **Source candidate:** `88899486d3771722f4e6f09f306b28e2a1ea7f23`
- **Source exact CI:** [run 47252628772 — success](https://github.com/tranngochien89/em-an-toan/actions/runs/47252628772)
- **Decision:** `PROVISIONAL_PASS` technical-only; phase review remains pending.

## Delivered evidence

- Character Bible: `docs/UX03/design-review/HF02.01/CHARACTER-BIBLE.md`.
- Four original SVG turnarounds for CH-SAO, CH-AN, CH-MINH and CH-LINH; 16 static view references in total.
- Roster, 45-assertion asset manifest, provenance register and 9/9 Chromium showcase evidence are committed with the source candidate.
- Local `npm run check` on the HF02 source candidate passed with 61/61 tests; CI on source HEAD passed verify, MariaDB QA, dependency audit, build and browser regression.
- Integrated candidate carries the latest HF01 check suite (62 tests); the difference is reconciled in `RECONCILIATION-REPORT.md`.

## Scope and review limits

These are static design candidates, not production sprite cuts, animation frames, or approved child-facing assets. Expression and pose matrices are written design references, not illustrated expression/pose sheets. Four inherited WebPs remain inventory-only; rights status for inherited and new artwork is pending specialist review. Owner visual approval, cultural/education, safeguarding and formal accessibility review remain pending. No HF01.10 approval is implied.
