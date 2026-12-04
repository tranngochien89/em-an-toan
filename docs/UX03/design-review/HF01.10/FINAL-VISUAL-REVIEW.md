# HF01 visual design review packet

**Technical review status: PASS on candidate SHA `344f81a827711626672b51c819fcf7a9208793ef`. Owner visual freeze: PENDING_OWNER_APPROVAL. Release gate: HOLD.** This packet collates review evidence; it is not the owner's visual decision, expert review, asset clearance, or release approval.

## Candidate surface inventory

- 15 landscape PNG design references (1440×810) with per-screen HTML source and manifest hashes under `HF01.02`.
- 15 independent portrait PNG artboards (390×844) with HTML/CSS sources, hashes and a 75-case viewport report under `HF01.04`.
- Runtime review captures: welcome desktop at 1440×900 and dialogue portrait at 390×844. The component gallery capture covers all 44 specimens.
- Offline HTML showcase: [`../HF01.09/index.html`](../HF01.09/index.html). It uses only relative checked-in assets, no server or remote font, and was opened with local Chromium: all 31 image references loaded and 44 catalog entries rendered.
- Exact screen paths and SHA-256 values: [`SCREENSHOT-INDEX.md`](SCREENSHOT-INDEX.md). Complete repository visual inventory: [`../HF01.09/asset-inventory.json`](../HF01.09/asset-inventory.json).
- Component/token review: [`../HF01.09/DESIGN-SYSTEM.md`](../HF01.09/DESIGN-SYSTEM.md), [`COMPONENT-CATALOG.md`](../HF01.09/COMPONENT-CATALOG.md), [`DESIGN-TOKENS.json`](../HF01.09/DESIGN-TOKENS.json) and [`USAGE-GUIDELINES.md`](../HF01.09/USAGE-GUIDELINES.md).

## Runtime behavior evidence

The shared runtime includes 15 components: `AccessibleObjectList`, `ActionButton`, `BackControl`, `CompanionBadge`, `ContextTitle`, `ConfirmationDialog`, `DialoguePanel`, `GameHUD`, `GradeSelector`, `LandmarkSign`, `ObjectHotspot`, `PageIndicator`, `SceneNavigation`, `SettingsRow`, and `VoiceControl`. The remaining 29 are reference primitives. Gallery classifications are 22 interactive and 22 semantic/static specimens; their exact purposes and props are in the component catalog and JSON registry.

Browser regressions exercised map/object selection and accessible list, dialogue paging/replay/skip and focus, local voice unavailable fallback, route backtracking, collection states, selectors, adult reset cancel/confirm and focus return, keyboard input, reduced motion, and the gallery actions. `npm run check` and exact final HEAD GitHub Actions passed.

## Art direction observations and known limitations

- The candidate preserves the HF01.05 forest/paper/riverside palette and Vietnamese storybook framing; scene art is contained where cropping could remove contextual details.
- S11 is a neutral G03 matching presentation with six selectors. It documents layout only; no gameplay rules or learning progression are approved.
- S13 uses the canonical Ven sông object set: Cây xanh, Ghế nghỉ, Bông hoa, Chiếc diều.
- S06's inherited room art remains unfurnished. No substitute art has been fabricated.
- S12 route strokes cross decoratively and do not encode a safe or real route. Character artwork remains single-pose. Future game-specific production art is out of scope.
- Portrait/landscape and type scaling results are desktop Chromium emulation. No physical-device session, real OS text-size test, safe-area ergonomics review, screen-reader session, expert WCAG audit or child usability study has been completed.

## Required owner review checklist

The owner must inspect the 30 artboards, runtime captures, component examples, palette/token candidate and known limitations. Record the exact candidate SHA, reviewer identity, decision and timestamp. Keep asset rights, educational content, child safeguarding, device QA and accessibility approvals distinct. The unsigned checklist is [`REVIEW-CHECKLIST.md`](REVIEW-CHECKLIST.md).

## Gate statement

`freeze-candidate.json` records `PENDING_OWNER_APPROVAL`, null owner fields, `approvedCatalogCount: 0`, and `releaseStatus: HOLD`. Nothing in this packet approves rights, educational content or child-facing release.
