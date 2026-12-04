# HF03.12 Review Checklist

## Technical evidence

- [x] Playback begins only after an explicit narration action.
- [x] Local Vietnamese voice filter; remote TTS is absent.
- [x] Starting another utterance or leaving a scene cancels current speech.
- [x] Stale callbacks do not replace the current status.
- [x] Missing voice and unsupported API leave the visible caption available.
- [x] Unit, desktop/mobile browser, typecheck, build, export, and exact CI evidence recorded.

## Human review still required

- [ ] Test on physical Android and iOS devices with their local voice lists.
- [ ] Adult reviewer checks Vietnamese pronunciation, pacing, and voice neutrality.
- [ ] Accessibility specialist checks speech status/captions with VoiceOver and TalkBack.
- [ ] Child safeguarding review confirms narration and fallback language are appropriate.

No item in the human review section is marked complete by automated tests.
