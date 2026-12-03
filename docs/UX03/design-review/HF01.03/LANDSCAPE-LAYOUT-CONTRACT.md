# HF01.03 — Landscape layout contracts

**Status: REVIEW.** Fifteen machine-readable screen contracts are defined in [`landscape-contracts.json`](./landscape-contracts.json). They use the real `S01`–`S15` screen IDs, model transitions/place IDs, scene object coordinates, and route graph. Runtime model/engine state is authoritative when a static artboard and runtime behavior differ.

## Source boundary

Base is `feature/ux03-premium` at `496204f101a257e69a637fc095791197b1d05349`. The ZIP container was not present at `C:\project\ai\input\em-an-toan\EAT-UX03-HF01.02-15-Mockups.zip`; the owner supplied its extracted contents at `C:\project\ai\input\EAT-UX03-HF01.02-15-Mockups`. The extracted tree contained the expected 48 files, no symlinks or unexpected paths, and its manifest is semantically identical to the committed HF01.02 manifest. All 15 PNGs and 9 WebPs independently match committed manifest hashes, byte counts, and dimensions. Thus the review asset content is synchronized and verified item-by-item, but the ZIP container's own SHA-256 (`54178f…34876`) and byte count cannot be confirmed without the ZIP file. Contracts point to the imported PNGs and mark their extracted-package/manifest verification explicitly.

## Geometry and behavior

- Logical map reference is 1440×810 with 32 px safe margin, centered contain fit, and invertible world/CSS coordinates. Region scenes retain their 800×540 aspect ratio.
- The 15 contracts define screen regions, action events/targets, control anchors and rectangles, z-order, focus order, text fallback, state coverage, and whether data is a fixture or real session state.
- S04 binds all four place IDs. S10 records all four regions’ four object IDs and exact normalized runtime coordinates. S11 references six existing adapters; its S11 contract does not claim new finished game art. S12 preserves the fictional engine graph and required checkpoints.
- Targets remain at least 44×44 CSS px with 8 px spacing where feasible. Layout reflows into labeled native lists/vertical scroll rather than shrinking targets. Background and SVG edges cannot intercept controls; keyboard focus, visible labels, and reduced-motion behavior remain required.
- The seven landscape sizes in the contract plus 320×640 and 390×844 portrait regressions were exercised in Chromium. Browser emulation is not a physical-device check.

## Limitations

All 15 PNGs were opened and inspected at native 1440×810 resolution; all 15 local HTML artboards also opened in Chromium with image assets loaded, no external requests, no console/page errors, and no clickable target below 44 CSS px. S12's decorative route edges cross while nodes remain distinct; this is logged for review. Contract/browser checks do not approve art, educational content, rights, phase freeze, child release, or any protected gate. HF01.02 and HF01.03 remain REVIEW because the ZIP-container digest cannot be checked here and independent art/rights/phase review remains pending. See [`EAT-UX03-HF01.02-SYNC.json`](../../PM/evidence/EAT-UX03-HF01.02-SYNC.json) for per-file evidence.
