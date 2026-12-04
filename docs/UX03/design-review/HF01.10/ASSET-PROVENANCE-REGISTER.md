# Asset provenance register — HF01 final candidate

## Scope and boundary

The checked-in HF01.02 manifest records 15 landscape PNG reference artboards and 9 inherited WebP runtime/reference assets. The prior source-ingestion evidence records 48/48 archive entries matching its source manifest and exact historical Git blobs. The ZIP is not re-opened for this close review. Hashes below are SHA-256 of the current files in this branch; they establish byte identity only, not ownership, license, consent, or commercial/educational permission.

All inherited illustrations remain `review-only`; asset register rights review is pending. No rights clearance is inferred from AI-assisted provenance or Git presence. Vector props in the artboards are illustrative UI placeholders, not claimed as cleared final artwork. New portrait screenshots are derivative design evidence using these inherited references; their source hashes are in `portrait-artboards.json` and their provenance inherits the same unresolved rights gate.

## Complete tracked visual inventory

The current generated [`asset-inventory.json`](../HF01.09/asset-inventory.json) inventories **117 tracked repository raster/vector files** by path, format, byte size and SHA-256. **48 files are HF01 review assets**: 9 inherited WebP, 15 landscape source PNGs, 3 landscape contact sheets, 15 portrait derivatives, 2 locally authored HF01.05 SVG proposals, 1 component gallery capture, 2 runtime captures and 1 UX03 public scene WebP. The other 69 files are outside HF01 review scope (including separate UX02 public artwork and draft authoring illustrations); each is still listed with its current hash and unresolved license state. The committed screenshot index provides direct references to all 33 review captures.

**License-cleared count: 0.** The machine-readable inventory records every image/vector as `NOT_VERIFIED` and `REVIEW_ONLY`; this is an explicit rights boundary, not a finding that files are necessarily unlicensed. Individual attribution, consent, commercial/educational distribution and derivative permissions were not present as verified evidence at this review. A specialist with access to the original creator/source/license records must complete the disposition field for every asset before public distribution.

The locally authored logo vectors and rendered compositions have their creation method documented, but that does not settle project-name/brand adoption, inherited-art rights, or underlying SVG/font dependencies. The prior source-ZIP file/hash reconciliation confirms byte identity only; it is not a license.

## Inherited WebP files

| File | SHA-256 | Provenance / status |
|---|---|---|
| `assets/an.webp` | `2d81edac1ec4e1bc99c18cd9910514cafa40c6632e7e72912664eccfdced0193` | inherited HF02/UX03 artwork; review-only; rights pending |
| `assets/home.webp` | `75f3fe97fca3666fa5d6a44882757264b6ddc75e55464b6d8a5b2849c53fb0ce` | inherited HF02/UX03 artwork; review-only; rights pending |
| `assets/linh.webp` | `cd5fb51e5dabc244809f4e5e7537b3cfc326cf0c0aa1e5c779c21c9e09086d0f` | inherited HF02/UX03 artwork; review-only; rights pending |
| `assets/minh.webp` | `35086b2e82639ab862a24256be8f29d86e8d328d5b90882b55c839fbee625d98` | inherited HF02/UX03 artwork; review-only; rights pending |
| `assets/neighborhood.webp` | `6b154d8a2a68e58c3225297bba2bbac06a7783c862ae6856ff4ba7990fc950e4` | inherited HF02/UX03 artwork; review-only; rights pending |
| `assets/park.webp` | `37ac875dc09076ccb005a6687f8175b0816ee72ddfe97bc8d624c7967177af9f` | inherited HF02/UX03 artwork; review-only; rights pending |
| `assets/school.webp` | `a253102806822fcc6ea1fe964aeef2b9eda689ee2fa20f929b21910a0a89be8d` | inherited HF02/UX03 artwork; review-only; rights pending |
| `assets/star.webp` | `69ef4e00847a17ae22ca20ca6963ffecf727fb9903fe9ae5671c5e87fa4c5f74` | inherited HF02/UX03 artwork; review-only; rights pending |
| `assets/world-map.webp` | `84a0ba962ac48d0283769c6f54e44593ecc743e35196b37c19ef4d6af8ed69e9` | inherited HF02/UX03 artwork; review-only; rights pending |

## Landscape reference artboards

All are under `docs/UX03/design-review/HF01.02/`; the exact source identity and prior source archive check are recorded in the committed source verification JSON and manifest.

| PNG | SHA-256 |
|---|---|
| `screens/01-welcome.png` | `88724328841dd4d3e956775c61fd856e9382dd4f3bce6900b825064a42931d5c` |
| `screens/02-companion.png` | `9e394e48355d0ec0c79e8b77eadda36e2d429d16b55c8bad995881bd4b710312` |
| `screens/03-grade.png` | `fc7c810076ee07e16651f58c1b8001e26c74bcd6e7c591f4182f3bf1788602e2` |
| `screens/04-world-map.png` | `91a11890248a95e9a70f94038ce319ee99bf74ddbf4be800ecd28e473054f224` |
| `screens/05-riverside.png` | `ac7ccbc52e547d4bae58c4e130a3b8ba851378dae69fc338d1addea0a4f526b4` |
| `screens/06-home.png` | `a62c7858b1e3493b66f89ca4aa9ef165b6a2f6ca5594fa92c4a42667a01a3b29` |
| `screens/07-neighborhood.png` | `92de643a0fbf407ccebede5296f4aedcfe669d57da2fbe87c894cf8aae5c19b9` |
| `screens/08-school.png` | `bc7fe8263d0270a9e75aaa51c4cb139cdb5fd86738eb90edf8ad129cc97a1f88` |
| `screens/09-dialogue.png` | `e36d3c30d7c04b91c24f93345d6e5965053376578188d09f3d37521ca145ed19` |
| `screens/10-discovery.png` | `c18d2a0b5b2f9a7a6cd64c3ccb07204b2ed5794b3885776b0b59129fd7f25ab4` |
| `screens/11-mini-games.png` | `abf08e8786508870118ce0fd4d890df816ab936a9edfb48b7ec0aabb88c39984` |
| `screens/12-route.png` | `ab9b165dc035fc8ec5408ecac29e1260fafcb67093a6d96c095d1b0e15559d29` |
| `screens/13-collection.png` | `355dd67368050ab3c536f1a896f0534ee42c8120167c8da4ce8854d7033a9c3b` |
| `screens/14-journal.png` | `184aa4c67d6406ece2b22034686dfac1841eeb18c503032f238c04b8d0088f2b` |
| `screens/15-adult.png` | `d61921c44fd8b6efd6a3c42e69b7e1364a3b89cbe9a87e81eda7f09a19f133ed` |

## Required independent review

Asset owner/rights specialist must record creator/tool and source, applicable license/terms, consent/release where relevant, attribution, derivative/redistribution permissions, and an explicit disposition for each asset before release. Until then the published catalog remains zero and the release gate stays HOLD.
