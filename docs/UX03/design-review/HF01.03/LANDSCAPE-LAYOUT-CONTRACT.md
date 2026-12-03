# HF01.03 — Landscape layout contracts

**Status: REVIEW.** Fifteen machine-readable screen contracts are defined in [`landscape-contracts.json`](./landscape-contracts.json). They use the real `S01`–`S15` screen IDs, model transitions/place IDs, scene object coordinates, and route graph. Runtime model/engine state is authoritative when a static artboard and runtime behavior differ.

## Source boundary

Base is `feature/ux03-premium` at `5794252b9e68df0b0de74fa82aef2f6fb52733549`. The task ZIP was not present at `C:\project\ai\input\em-an-toan\EAT-UX03-HF01.02-15-Mockups.zip` on this Windows machine, so archive SHA, byte count, ZIP safety, 15 PNG dimensions/hashes and five higher-resolution WebPs could not be re-verified or imported. The source PNG paths and SHA-256 values in contracts are copied from the committed HF01.02 `MANIFEST.json` and marked `expected-from-MANIFEST.json; archive absent`; they are not claims of local file verification. No exact asset sync is claimed. The existing 20 text source files and nine convenience WebPs remain as committed; do not confuse the latter with the exact archive.

## Geometry and behavior

- Logical map reference is 1440×810 with 32 px safe margin, centered contain fit, and invertible world/CSS coordinates. Region scenes retain their 800×540 aspect ratio.
- The 15 contracts define screen regions, action events/targets, control anchors and rectangles, z-order, focus order, text fallback, state coverage, and whether data is a fixture or real session state.
- S04 binds all four place IDs. S10 records all four regions’ four object IDs and exact normalized runtime coordinates. S11 references six existing adapters; its S11 contract does not claim new finished game art. S12 preserves the fictional engine graph and required checkpoints.
- Targets remain at least 44×44 CSS px with 8 px spacing where feasible. Layout reflows into labeled native lists/vertical scroll rather than shrinking targets. Background and SVG edges cannot intercept controls; keyboard focus, visible labels, and reduced-motion behavior remain required.
- The seven landscape sizes in the contract plus 320×640 and 390×844 portrait regressions were exercised in Chromium. Browser emulation is not a physical-device check.

## Limitations

The PNG mockups could not be opened or visually checked because the archive is missing. Current source artboards can be opened from `docs/UX03/design-review/HF01.02/`, but their screenshot gallery expects the unimported PNG files. Local contract/browser checks do not approve art, educational content, rights, phase freeze, child release, or any of the protected gates. HF01.02 remains REVIEW until the exact ZIP is available and verified; HF01.03 remains REVIEW until archive-bound source provenance and candidate CI are recorded.
