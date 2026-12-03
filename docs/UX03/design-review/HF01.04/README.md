# HF01.04 — Portrait artboards

15 standalone 390×844 portrait artboards are generated from `portrait-artboards.json` by `scripts/generate-ux03-portrait-artboards.mjs` and rendered as separate PNGs by `scripts/render-ux03-portrait-artboards.mjs`. `MANIFEST.json` records native dimensions, bytes, SHA-256, inherited art references and review limits. `portrait-contracts.json` binds each reference hash to screen layout and canonical ids.

Run `node scripts/generate-ux03-portrait-artboards.mjs` then `node scripts/render-ux03-portrait-artboards.mjs`. References are review-only and outside public export; they do not grant freeze, rights, content approval or child release.
