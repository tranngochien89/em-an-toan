# HF01.09 — Component inventory

Registry: [`component-registry.json`](component-registry.json). It contains one record per named export, with typed props, semantic purpose, usage screens, rendered Vietnamese specimen, interaction coverage, 44 px minimum for interactive examples, and runtime classification.

## Foundations — 6

ActionButton · IconButton · BackControl · TextLink · ToggleControl · ChoiceTile

## Shell — 7

GameFrame · GameHUD · ContextTitle · CompanionBadge · GradeSelector · CompactMenu · SceneNavigation

## Scene — 7

AspectFitScene · LandmarkSign · ObjectHotspot · AccessibleObjectList · SceneCaption · ObservationMarker · SceneFallback

## Dialogue — 6

DialoguePanel · SpeakerPortrait · SpeakerName · DialogueText · PageIndicator · VoiceControl

## Gameplay presentation — 7

GameSelector · Playfield · MatchTile · MatchConnector · SequenceCard · RouteNode · RecallCard

## Journal and collection — 5

RegionFilter · CollectionTile · AlbumEmptyState · JournalEntry · JournalPage

## Feedback and settings — 6

InlineStatus · ErrorNotice · LoadingNotice · SettingsRow · ConfirmationDialog · AdultPreviewNotice

## Runtime and review classification

Integrated in `experience.tsx` (15): AccessibleObjectList, ActionButton, BackControl, CompanionBadge, ContextTitle, ConfirmationDialog, DialoguePanel, GameHUD, GradeSelector, LandmarkSign, ObjectHotspot, PageIndicator, SceneNavigation, SettingsRow and VoiceControl. The remaining 29 exports are purpose-specific review primitives with actual prop contracts and rendered specimens; their registry status is `review-reference`. Only the 22 controls listed as `interactive: true` are claimed as working gallery interactions; the other 22 are semantic examples and are not presented as active controls.

No component or fixture approves asset rights or learning content. The G03 match specimen illustrates presentation and does not claim new gameplay behavior.
