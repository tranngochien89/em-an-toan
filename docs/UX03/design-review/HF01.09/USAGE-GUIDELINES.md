# UX03 component and token usage guidelines

## Choose the right layer

1. Use an `integrated` component when the screen already uses it through the canonical experience state/reducer.
2. Treat `review-reference` components as documented design primitives. Their working gallery interaction is a specimen, not evidence of runtime game behavior.
3. Keep data, navigation and state transitions in the experience/reducer or an approved engine adapter. UI components should render state and call supplied callbacks; they must not invent progression or lesson correctness.
4. Check the component's catalog row for purpose, props, screens, semantic element, state and fixture before introducing another component. Do not create a wrapper solely to increase the count.

## Actions, choices and navigation

- Use a native button for an action and an anchor only for a real destination. Icon-only actions need a visible tooltip and an accessible name.
- Use `aria-pressed` only for a toggle-like or independently selectable button. Use a labeled native checkbox for settings and native disclosure for optional content.
- Controlled choices receive a selected ID/value and callback from their parent. Keep disabled, selected and focus states visually distinct; expose selected state in the accessibility tree.
- Keep touch targets at least 44×44 CSS px in the reviewed system. The layout report checks this in emulated browser viewports; it does not certify physical target comfort.
- Preserve back/exit control. Do not trap learners in a screen or use artificial urgency, score pressure, ranking, monetization, or locked safety information.

## Scenes, dialogue and gameplay fixtures

- Scene images use contain-fit behavior where cropping could remove context. Provide useful alternate text, a readable caption when needed, and a native object list that can operate without hotspot precision or canvas input.
- Keep visible story copy available when voice is off, unavailable, or not started. Voice playback is user initiated; do not add remote TTS without a separate privacy and safeguarding review.
- Announce page count without gating reading. Move focus to the new dialogue heading after explicit page changes; replay must not reset unrelated experience state.
- Game presentation specimens can demonstrate existing adapters. They do not create correct answers, new rules, progress, or approved educational content.
- Empty collection and loading/error messages should explain the state and next safe action without blame or punitive language.

## Visual composition and responsive behavior

- Use Forest/Paper for primary text and surfaces. River is paired with Paper for text-bearing actions. Sunshine and Leaf are accents; do not use them for small text on Paper. Do not rely on hue alone to communicate selection, errors, or progress.
- Keep text on an opaque or sufficiently stable panel when placed over inherited artwork. Use the landscape and portrait contracts for screen-specific layout rather than scaling one composition blindly.
- Respect safe areas, 320 CSS px minimum layouts and reduced-motion settings. Let content grow vertically when text increases. Do not clip the main story or required action to preserve a fixed card height.
- Maintain a visible focus ring. Ensure focus and selected states stay distinct from hover and color-only states.

## Dialogs, settings and review surfaces

- Destructive reset actions require confirmation and must return focus to the initiating control after cancel/close.
- Adult settings and design review surfaces must be labeled as adult-only. A design-review link does not authorize exposing review content on child-facing routes.
- Provide meaningful empty, error, loading, selected and disabled states where the component supports them. Do not claim states are implemented when the registry does not list them.

## Before reuse

- Confirm exact source component and registry record; confirm the screen contract; use an approved data adapter; run keyboard and narrow viewport checks; check visible label/accessible name parity; check reduced motion; inspect the offline showcase.
- Confirm asset source, creator, license, attribution, consent and derivative/redistribution permissions independently. Git presence or a successful build is not permission to publish.
- Educational language, safety advice, child data, safeguarding and final visual freeze require their respective owner/specialist approvals.
