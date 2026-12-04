# Final visual review — HF01 corrective candidate

**Status: PROVISIONAL_PASS for technical layout evidence; PENDING_OWNER_APPROVAL for visual freeze.** This review records the local candidate, not an owner or art-direction decision.

## Screens and runtime surfaces

- 15 landscape references: `docs/UX03/design-review/HF01.02/screens/` (1440×810 source artboards).
- 15 independent portrait artboards: `docs/UX03/design-review/HF01.04/screens/` (390×844 render viewport; separate HTML and PNG per screen). Latest renderer report and per-artboard hashes are in HF01.04.
- 15 responsive landscape contracts and portrait contract/regression reports are retained as generated evidence. Desktop/mobile breakpoints and narrow viewport overflow are checked in browser emulation.
- Runtime reuses 15 components: `AccessibleObjectList`, `ActionButton`, `BackControl`, `CompanionBadge`, `ContextTitle`, `ConfirmationDialog`, `DialoguePanel`, `GameHUD`, `GradeSelector`, `LandmarkSign`, `ObjectHotspot`, `PageIndicator`, `SceneNavigation`, `SettingsRow`, and `VoiceControl`. Gallery presents 44 distinct exports with 22 interactive and 22 semantic specimens.
- S11 includes a neutral G03 matching presentation, without a learning rule or progression claim. S13 now shows Ven sông objects. The fixed index is explicitly labeled adult review navigation, not score/progress.

## Accessibility evidence and limits

Automated DOM/keyboard regression checks focusability, accessible names, Enter/Space paths, selected states, native checkbox/details, dialog cancel/confirm focus return, dialogue focus on page changes, local voice unavailable fallback, and reduced-motion CSS. The 75 portrait checks cover five emulated viewport sizes and the 105 landscape checks cover seven sizes. A 195×422 CSS viewport emulates a narrow/zoomed layout but does not emulate real 200% system text scaling. These are browser-emulation checks. No physical Android/iOS device session, VoiceOver/TalkBack audit, expert WCAG review, or child usability study has been performed. Color contrast and reading level still require human review.

## Known visual limitations

Inherited single-pose character artwork and illustrative SVG props remain; S06 still lacks furnished room art. S12's decorative route edges cross while node targets remain separate. G03 and other game scenes are UI concepts, not production game art. Content is neutral preview text, not approved educational material. Small-screen browser views are not a substitute for physical devices, device safe areas, real text scaling, touch ergonomics, or assistive technology.

Owner visual sign-off, independent art direction, device/accessibility QA, safeguarding and educational review are outstanding. See `PHASE-ACCEPTANCE.md` and `RELEASE-GATE-STATUS.md`.
