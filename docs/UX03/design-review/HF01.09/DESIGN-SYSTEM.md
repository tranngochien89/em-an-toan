# UX03 Design System V1.0 Candidate

**Status: candidate for owner review.** This document records a reusable HF01 UI system, not the owner's Visual Design Freeze, a production asset clearance, or a guarantee of accessibility compliance. Candidate source SHA for the current correction lane is `344f81a827711626672b51c819fcf7a9208793ef`.

## Scope and implementation boundary

- 44 distinct, named, purpose-specific React exports are catalogued. Fifteen integrate with canonical UX03 runtime screens; 29 are documented review references. Variants are not counted as components.
- The development gallery contains 22 isolated interactive specimens and 22 semantic/static specimens. Gallery behavior does not imply every reference primitive is connected to gameplay.
- Typed props, intended screens, semantics, Vietnamese fixture, interaction classification, and state notes are captured in [`component-registry.json`](component-registry.json). The readable, one-row-per-component catalog is [`COMPONENT-CATALOG.md`](COMPONENT-CATALOG.md).
- The gallery is development-only and absent from static export. `index.html` is a separate static review packet that opens offline from the repository.
- Visual references include 15 landscape and 15 independent portrait screens. They are review designs, not a commitment that every final art asset or scene is approved.

## Foundations and tokens

The machine-readable token set is [`DESIGN-TOKENS.json`](DESIGN-TOKENS.json); use and responsive rules are in [`USAGE-GUIDELINES.md`](USAGE-GUIDELINES.md). Brand color roles follow the HF01.05 candidate identity:

| Token | Value | Primary role | Contrast note |
|---|---|---|---|
| Forest | `#173F34` | HUD, headings, strong text on Paper | 10.61:1 with Paper |
| Paper | `#FFF3D8` | Storybook cards and high-contrast controls | 10.61:1 with Forest |
| River | `#32745B` | Primary action/selected state with Paper foreground | 5.04:1 with Paper |
| Muted | `#365B46` | Secondary text on Paper | 6.95:1 with Paper |
| Sunshine | `#E8BD64` | Small decorative accent or focus accent on Forest | 6.62:1 with Forest; not small text on Paper |
| Leaf | `#A9C88C` | Scene/selection accent | 6.30:1 with Forest; not small text on Paper |

The ratios are HF01.05 candidate pair calculations, not a full screen-by-screen WCAG audit. Color never represents an action or state by itself. Spacing, type, radii and motion values in the JSON are implementation guidance for this candidate; values are not yet fully centralized in runtime CSS.

## Component families and count

| Family | Count | Responsibility |
|---|---:|---|
| Foundations | 6 | Actions, links, toggles, choices and back navigation |
| Shell | 7 | Game frame, HUD, context, grade and scene navigation |
| Scene | 7 | Contain-fit art, landmarks, object discovery and accessible scene alternatives |
| Dialogue | 6 | Speaker, story text, page context and user-started voice control |
| Gameplay presentation | 7 | Existing adapter and neutral match/sequence/route presentation |
| Journal and collection | 5 | Region filtering, observation cards and empty states |
| Feedback and settings | 6 | Status/error/loading semantics, settings and confirmation |
| **Total** | **44** | **15 runtime integrated; 29 review references** |

## Interaction and accessibility contract

- Interactive gallery specimens use a native button, link, disclosure, checkbox or dialog element. Buttons and links have a minimum 44 CSS px target in the reviewed examples and an explicit keyboard focus treatment.
- Selected controls expose their state programmatically (including `aria-pressed` where appropriate). Routine updates use polite status output; recoverable errors use an alert. Scene objects remain available in a native DOM list and do not depend on canvas hit-testing alone.
- Dialog uses the browser modal API, Escape cancellation and focus return. Dialogue page changes move focus to the relevant heading. Voice action is user initiated; when local narration is unavailable, visible story text remains available.
- Reduced-motion styling suppresses nonessential animation. Reset requires native confirmation. No external voice service is implied.
- These measures have automated DOM/keyboard/browser evidence. Physical Android/iOS, manual screen-reader, real system text scaling, expert accessibility, child usability and safeguarding review are not complete.

## Visual use and review artifacts

- Use illustrated scene art as a contained scene layer and put controls in distinct paper/forest panels; keep navigation and story text legible over art.
- Prefer one clear action per screen. Preserve a visible way back, an accessible object list for scene exploration, and readable dialogue text independent of voice.
- Review 15 landscape and 15 portrait references through [`index.html`](index.html), [`SCREENSHOT-INDEX.md`](../HF01.10/SCREENSHOT-INDEX.md), and the individual linked artboards. See [`FINAL-VISUAL-REVIEW.md`](../HF01.10/FINAL-VISUAL-REVIEW.md) for limitations and decision status.
- Known art limitations: S06 has an unfurnished inherited room illustration; S12 route strokes are decorative and do not encode a real route; character art remains single-pose; G03 is a neutral presentation fixture, not a production mini-game.

## Release boundary

All inherited artwork and derived screen references remain review-only pending rights and redistribution review. No educational sample, story, safety instruction or child-facing route is approved by this system. The candidate cannot be treated as production-ready or frozen until owner and specialist gates are independently recorded. HF01.10 remains `PENDING_OWNER_APPROVAL`; the release gate remains HOLD.
