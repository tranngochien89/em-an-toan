# HF01.09 — UX03 component system (corrective candidate)

## Scope and count

The system contains **44 distinct purpose-specific React components** in `apps/web/src/components/ux03/ui.tsx`; variants are not counted. Fifteen are integrated into the actual experience: `AccessibleObjectList`, `ActionButton`, `BackControl`, `CompanionBadge`, `ContextTitle`, `ConfirmationDialog`, `DialoguePanel`, `GameHUD`, `GradeSelector`, `LandmarkSign`, `ObjectHotspot`, `PageIndicator`, `SceneNavigation`, `SettingsRow`, and `VoiceControl`. The other 29 are typed reference primitives demonstrated in the development-only gallery; they are not claimed as shipped game logic.

The gallery contains **22 interactive specimens** and 22 semantic read-only specimens. Each interactive example has a named action or controlled state and a keyboard path. Fixtures use Vietnamese neutral content. The G03 match presentation is a visual example only; no new mini-game rules or progress were added.

## Tokens and use

| Token | Value | Use |
|---|---|---|
| Forest | `#173F34` | headings, primary navigation and emphasis |
| Paper | `#FFF3D8` | primary surface |
| River | `#32745B` | selected and primary states |
| Sunshine | `#E8BD64` | restrained highlight |
| Leaf | `#A9C88C` | secondary selection and scene accents |

All new interactive examples use native buttons, links, disclosure, checkboxes or dialog elements. Interactive targets have a 44 CSS px minimum; selected controls expose `aria-pressed`, status changes use polite live output, errors use alert, the object list remains native DOM, and reduced-motion rules remain in the scoped stylesheet. `ConfirmationDialog` uses the browser's modal dialog API, supports Escape cancellation and native focus return.

## Component families

| Family | Count | Components |
|---|---:|---|
| Foundations | 6 | ActionButton, IconButton, BackControl, TextLink, ToggleControl, ChoiceTile |
| Shell | 7 | GameFrame, GameHUD, ContextTitle, CompanionBadge, GradeSelector, CompactMenu, SceneNavigation |
| Scene | 7 | AspectFitScene, LandmarkSign, ObjectHotspot, AccessibleObjectList, SceneCaption, ObservationMarker, SceneFallback |
| Dialogue | 6 | DialoguePanel, SpeakerPortrait, SpeakerName, DialogueText, PageIndicator, VoiceControl |
| Gameplay presentation | 7 | GameSelector, Playfield, MatchTile, MatchConnector, SequenceCard, RouteNode, RecallCard |
| Journal and collection | 5 | RegionFilter, CollectionTile, AlbumEmptyState, JournalEntry, JournalPage |
| Feedback and settings | 6 | InlineStatus, ErrorNotice, LoadingNotice, SettingsRow, ConfirmationDialog, AdultPreviewNotice |

The registry records actual props, semantic element, intended screens, demo fixture, interactive/reference classification, target size and rights boundary for every entry. The gallery is imported only by the development server branch and is absent from static export.

## Evidence and limits

- Registry validator: 44 unique implementations with component-specific class markers, 15 runtime integrations, 22 interactive specimens, five malformed-registry negative cases.
- `tests/e2e/ux03-component-gallery.spec.ts`: rendered all 44 cards; keyboard exercises every interactive specimen and checks each action/state family, native disclosure, object observation, voice state, adapter selection, checkbox, modal Escape/confirm and focus return.
- Source components are UI code. Associated art, license, learning-content, safeguarding and final visual acceptance are separate gates. Physical-device and manual screen-reader audits are still pending.
