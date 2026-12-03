# Repository handoff and exact archive boundary

All 20 original source text files in this directory were transferred with matching SHA-256 hashes from the locally rendered review package. The full **EAT-UX03-HF01.02-15-Mockups.zip** (21,838,369 bytes, SHA-256 `54178f53f2cd068f43f71297ab33d85d33cf06aa5221c23d59fb1c4218e34876`) was delivered in the project conversation, not committed. It contains the 15 individual 1440×810 PNGs, exact WebPs, HTML/CSS, gallery, manifest and render evidence. This repo stores source text and nine existing runtime art blob references as a convenience; five are lower resolution than the exact package assets. The `MANIFEST.json` describes the exact delivered archive, not the fallback repository asset copies. Extract the archive to a separate folder to reproduce the exact review set; do not mix the fallback files with the exact screenshot archive or mistake a fallback hash mismatch for a corrupted archive. Open the numbered HTML artboards directly for a quick repository-source visual review. The gallery index expects the PNGs from the archive. These docs must never be copied into the public build or PWA.

| Asset | Repo convenience copy |
|---|---|
| home, neighborhood, park, school | Inherited identical-size scene blobs |
| an, minh, linh, star | Original HF02 smaller sprites, not the higher-resolution review re-encodes |
| world-map | Original UX03 smaller map, not the higher-resolution review re-encode |

No new painted final asset rights or independent acceptance claimed.

## Windows local execution addendum — 2026-12-03

The execution lane at `feature/ux03-hf01.03-local` checked the task's exact input path, `C:\project\ai\input\em-an-toan\EAT-UX03-HF01.02-15-Mockups.zip`; the file was not present. Therefore the stated archive size/hash, ZIP entry safety, individual PNG/WebP hashes and dimensions, and exact sync counts have not been independently rechecked on this machine. No ZIP or substitute was imported. The source files and convenience assets listed above retain their prior repository status. See `docs/UX03/PM/evidence/EAT-UX03-HF01.03.md` for the evidence and remaining archive-dependent work.

## Extracted package sync update — 2026-12-03

The owner supplied the extracted package at `C:\project\ai\input\EAT-UX03-HF01.02-15-Mockups`. Its inventory contains the expected 48 files, no symlinks, and no unexpected paths. The extracted `MANIFEST.json` is semantically equal to the committed manifest. Every one of the 15 PNGs and 9 WebPs matches the committed item hash, byte count, and dimensions. All 15 PNGs and all three contact sheets are now present under this review-only folder; five WebPs (an, minh, linh, star, world-map) were replaced with the manifest-matching copies while four already-matching WebPs were retained. The missing `screens.json` metadata was added. Source HTML and `index.html` matched byte-for-byte; design.css, README.md, render-check.json and MANIFEST.json have line-ending-only byte differences and were left untouched. The original ZIP container was not supplied at its specified path, so its own expected size and SHA-256 remain unverified. Per-file evidence: `docs/UX03/PM/evidence/EAT-UX03-HF01.02-SYNC.json`.

## Supplemental verification — original ZIP recovered

The later [original ZIP verification](../../PM/evidence/EAT-UX03-HF01.02-ORIGINAL-ZIP-VERIFICATION.json) confirms the exact original container, all 48 entry bytes against PR #94 candidate `8710491c2e6b34d47e095c1efdfacf2d92e6d45c`, and all 24 manifest images. This supersedes the missing-container blocker, not the historical Windows evidence. The ZIP need not be reconstructed or committed. Final art/rights/phase acceptance is still pending.
