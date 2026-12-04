# HF03.12 — Audio Manager Candidate

Status: technical review candidate. Audio is optional and starts only after a learner activates a narration control. The visible Vietnamese text remains the source of content and stays on screen when speech is unavailable.

## Behavior contract

- `AudioManager.speakLocal()` selects only a `localService` voice whose language begins with `vi-` or `vi_`.
- It uses the browser's local Web Speech API. There is no remote TTS endpoint, fetch, upload, or network audio fallback.
- Starting a new utterance cancels the previous one. Scene cleanup calls `stopVoice()` through the existing `UX03SceneManager` cleanup lifecycle; unmount also stops speech.
- Stale completion/error events are ignored after stop or scene change. Unsupported devices, empty narration, missing local Vietnamese voice, and speech errors announce a visible Vietnamese status with a text fallback.
- Narration controls remain explicit buttons. No autoplay, persistent microphone permission, or audio recording is present.

## Implementation and evidence

- Implementation: `apps/web/src/lib/audio-manager.ts`; compatibility exports: `apps/web/src/lib/local-narration.ts`.
- Runtime integration: existing UX03 story controls and scene manager cleanup in `apps/web/src/components/ux03/experience.tsx`.
- Automated contract: `tests/audio-manager.test.ts` (five injectable-platform unit tests).
- Browser regression: `tests/e2e/ux03.spec.ts` checks no automatic speech, visible caption/status, and cancel on scene exit in desktop and mobile Chromium.
- Runtime screenshot: `evidence/audio-manager-caption-status.png`. The test browser has no local Vietnamese voice, so it demonstrates the honest text fallback; it does not claim voice playback on a physical device.

## Review boundary

This establishes a technical local-only contract. It does not verify the availability, pronunciation, quality, privacy behavior, or accessibility of operating-system voices across actual devices. Physical-device, screen-reader, local voice inventory, and child-safeguarding review remain pending. No audio license or specialist approval is implied.
