# HF02.02 — Character Asset Production (Candidate)

**Task:** EAT-UX03-HF02.02 · Issue #29  
**Candidate baseline:** `2d29b787d380706e149e866c91527859e05fe287` (`feature/ux03-recon02`)  
**Task branch:** `feature/ux03-hf02-02-character-assets`  
**Review status:** internal adult review only; rights and specialist reviews pending.

## Delivery

Produced 12 distinct full-body character PNG masters with decoded transparent pixels: mascot Sao; six primary-school peers An, Minh, Mai, Bao, Quynh and Duy; three secondary-school peers Linh, Tuan and Huyen; adult helpers Co Hanh and Chu Son. Their roles and descriptions are in `roster-source.json`; technical facts, dimensions, SHA-256, alpha metadata and provenance are in `character-asset-manifest.json`.

All learner characters are presented as capable peers. Quynh's hearing device is an ordinary visible design feature. Adults are welcoming helpers. The set follows HF02.01's green, cream, river, ochre and leaf palette and reuses the internally generated CH-MAI image as a style cue for subsequent generations. PNG masters are original task outputs. No external character art, commercial franchise or third-party brand was imported.

The deliverable uses polished 2D storybook rendering with soft material texture. This is a raster production candidate, not an editable vector source or animation rig. Some secondary clothing accents and texture may need an art-director check against the flatter vector references in HF02.01. We have not described this as final production art.

## Review and safety limits

- The standalone offline showcase is `showcase.html`; the grouped and complete review packages are in `review-only-packages/`.
- Keep showcases behind authenticated review access if staged. They are not part of public routes, lessons, game runtime or export.
- Owner visual review of this character set is pending. HF01.10's freeze decision authorizes the baseline visual direction; it does not approve these new characters.
- Rights clearance, cultural/educational suitability, accessibility, disability representation, safeguarding and child-facing use remain pending their respective human reviewers.
- No gameplay scenes, potentially dangerous acts or instructional claims are depicted. Do not use these candidates to imply that an adult character is automatically safe or trusted in every context.

## Reproduction and validation

`node docs/UX03/design-review/HF02.02/build-character-assets.mjs` rebuilds the manifest, local showcase and offline review package folders from the 12 PNG masters and roster specification. `node docs/UX03/design-review/HF02.02/validate-character-assets.mjs` checks unique IDs and paths, PNG signatures, RGBA channels, minimum dimensions, decoded transparent pixel counts, SHA-256 integrity, roster count and pending approval gates.

The showcase is HTML/CSS with relative local images and no scripts, fonts, API calls or external resources. The folder remains review-only; `noindex` does not replace authentication controls.
