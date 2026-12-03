# UX02-HF01 — integrated preview candidate

Baseline PR #14 head 8710fdf, CI #47018723190 success. This batch creates a separate Next.js /ux02/ route linked from existing home. All ten native screens, four region scenes, editable vector environment, object sprites and consistent companion/child source components. No flattened screenshot rendering, real school branding or traffic signal artwork. S07–S10 independently implemented as live vector UI rather than final painted PNGs. Artwork remains procedural vector candidate, not the original six hand-painted references; professional art consistency and rights approval still pending.

| Task | Candidate scope / gate |
|---|---|
| HF01.01 | Original 10 local PNG digests verified against manifest. Shell cannot resolve GitHub, connector cannot access container binary bytes. Added Windows hash-checked sync script; original images NOT uploaded. |
| HF01.02 | Native logo with one StarFriend component, three original child variants, consistent palette. Formal visual/rights freeze pending. |
| HF01.03 | Independent S07–S10 integrated vector scenes and real controls; final hand-painted art/reference comparison pending. |
| HF01.04 | Separate SVG environment, object sprites, character layers, native buttons. Not final painted asset kit. |
| HF01.05–07 | Validated scene data, immutable inspection state, 10-screen navigation, four region hubs/observations, direct hotspots, accessible list, actual graph puzzle. |
| HF01.08 | Reuse existing six GamePreview adapters with neutral content and completion callback; warm scoped skin, not a complete redesign of each adapter. |
| HF01.09 | Real session-only unique visited-object journal and game completion callback. No fake learning progress or certificate. |
| HF01.10 | Optional local Vietnamese narration, brief entrance animation, reduced-motion override. No recorded audio or sprite animation pack. |
| HF01.11 | Responsive stage/control layouts, Chrome desktop/mobile test added. Tablet/real iOS/manual accessibility pending. |
| HF01.12 | Exact integration CI and screenshot review required. No child release. |

The source keeps the stable R03 home and reviewed lesson reader unchanged, adds opt-in UX02. Official catalog remains empty. No database or package lock change. Offline pack reader preserved, scene route does not promise full offline. Reset clears actual local lesson progress and session journal only after confirmation. Drafts stay in docs/content and out of Pages. Owner requested merge/deploy preview only after QA; no v1.0 or content approval. 

## Painted scenery integration
Four original AI-assisted, text-free 800×540 WebP scenery assets (school, park, home, neighborhood), 302240 bytes total, transferred as exact Git blobs and SHA-256-bound in [manifest](SCENE-ART-MANIFEST.json). Integrated with independent vector fallback, child/sprite/DOM hotspot layers; mobile painted scenes use a taller crop with independent object coordinates. Welcome reuses school and adult reuses home; map, fictional route and journal keep authored vector art. This improves art fidelity but not a full professional character or map art freeze. A second generated contact sheet was rejected because it contained incorrect text/flattened interface. No generated mockup used as production screenshot background. Manual visual and rights review remains pending.

## Integrated regression and visual evidence correction
Candidate `1b8d469` / CI #47021359657 PASS 3/3: 42 unit tests, 24 development E2E (+6 export-only skips), 30 static E2E, exact 4 artwork hashes/302240 bytes, 181 draft review packet files, MariaDB/audit. CI screenshot filter requires `visual-` prefix; initial artifact omitted UX02 screenshots. Follow-up uses that prefix, verifies real image dimensions, adds 320/768/1440 stage geometry and touch targets, keyboard navigation, focus on game entry/exit and a separate desk foreground. Exact follow-up CI and screenshot inspection required; real-device QA still pending.
