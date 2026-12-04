# HF01 final acceptance and human review checklist

Candidate under review: `344f81a827711626672b51c819fcf7a9208793ef`. The checked boxes below record only work evidenced in this candidate; unchecked human decisions stay pending.

## Technical package — PASS

- [x] Repository branch and PR target verified; worktree clean at baseline before these final packet updates.
- [x] Exact CI run 47240757931 succeeded on baseline SHA; PR check run 47242437976 also succeeded on that SHA (verify, MariaDB, dependency-audit).
- [x] 44 distinct component records and 44 implementation exports; 15 runtime-integrated, 22 interactive specimens and 22 semantic/static specimens.
- [x] 15 landscape and 15 portrait artboards, contracts, source HTML and per-file hashes are indexed.
- [x] Offline HTML showcase opened without a server; 31 image assets loaded and all 44 catalog entries rendered.
- [x] Asset inventory records 117 tracked repository raster/vector files, with 48 HF01 review files; every item has a SHA-256 and `NOT_VERIFIED` license status.
- [x] Accessibility, physical-device and safeguarding review plans are documented below; no unperformed review is marked pass.
- [x] `npm run check`, portrait/landscape regressions and related browser regression were run on the previous candidate. Final05 docs/manifest validator is separately run on final packet changes.

## Owner visual design freeze — PENDING_OWNER_APPROVAL

- [ ] Inspect all 15 landscape and 15 portrait PNGs at full scale using [`SCREENSHOT-INDEX.md`](SCREENSHOT-INDEX.md).
- [ ] Inspect runtime captures, the 44-component catalog/gallery, design tokens and usage guidance.
- [ ] Decide whether the palette, type hierarchy, storybook panels, scene cropping, dialogue and navigation feel right for the product.
- [ ] Review known limitations: unfurnished S06 room, decorative S12 crossings, single-pose characters and placeholder game presentation.
- [ ] Owner records an explicit decision, identity, timestamp, exact SHA and written evidence in `freeze-candidate.json` or the agreed approval system.

## Asset provenance and rights — BLOCKED pending rights owner/specialist

- [x] Inventory lists all 117 tracked raster/vector files and hashes; 48 files are in HF01 review scope.
- [x] Historical ZIP reconciliation exists for the 15 landscape PNG and 9 inherited WebP inputs. The archive is not re-opened for this task.
- [ ] For each asset, identify creator, original source, tool/prompt where relevant, applicable license/terms, attribution, consent/release, derivative permission and redistribution permission.
- [ ] Decide whether the original mockups, inherited WebP, public UX02/UX03 images, SVG logo proposal, generated draft illustrations and all derived screenshots can be used in the intended product.
- [ ] Rights specialist records disposition; publishable catalog remains zero until the release catalog is explicitly updated by an authorized reviewer.

## Accessibility and physical-device QA — PARTIAL / PENDING HUMAN QA

- [x] Automated DOM/keyboard names, Enter/Space, selected state, dialogue focus, modal cancel/confirm focus return, reduced motion, voice-unavailable fallback, 44 CSS px specimen targets and viewport overflow are covered in browser evidence.
- [ ] Test on at least one current Android phone and tablet; record make/model, OS, browser, viewport, orientation, safe-area and text/display settings.
- [ ] Test on at least one current iPhone and iPad; record device/OS/browser and screenshots. Check rotation, browser chrome, notches/safe areas and on-screen keyboard.
- [ ] Test real system text scaling through 200% or platform maximum; ensure long Vietnamese labels, body text, controls and dialogues reflow without clipping or obscuring actions.
- [ ] Manually test VoiceOver and TalkBack from onboarding through maps, object list, dialogue, settings, reset confirmation and return focus.
- [ ] Have a qualified accessibility reviewer inspect contrast, focus order, zoom/reflow, target spacing, error/status announcements, reduced motion and language/reading order; record findings and retest fixes.
- [ ] Include users with disabilities only through an approved, consent-based adult-supervised study protocol; no child usability study is claimed.

## Education, privacy and child safeguarding — PENDING SPECIALIST REVIEW

- [ ] Education specialist reviews actual Vietnamese wording, age band, pedagogical assumptions, inclusive representation and whether any safety guidance is accurate and age appropriate.
- [ ] Safeguarding specialist reviews route/scene interactions, dialogue tone, privacy, distressing scenarios, reporting/disclosure handling and adult-facing controls.
- [ ] Confirm no child PII, external voice service, coercive progression, dangerous reenactment, ranking, monetization or blocked safety knowledge is introduced.
- [ ] Any future child study requires guardian consent, assent, privacy controls and the approved safeguarding protocol before recruitment.

## Release authorization — HOLD

- [ ] Owner visual approval recorded on the exact candidate.
- [ ] Asset rights, education, safeguarding, specialist accessibility and device QA gates independently resolved.
- [ ] Phase acceptance and protected gate tracking updated by the authorized project process.
- [ ] Explicit release authorization after all prerequisites. This checklist does not authorize merge or production deploy.
