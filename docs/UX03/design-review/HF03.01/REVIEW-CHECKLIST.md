# HF03.01 Review Checklist

## Technical evidence

- [x] Fifteen canonical screen IDs register exactly once.
- [x] Runtime screen changes transition the active manager in step with UX03 state.
- [x] Outgoing scene cleanup runs before next scene entry.
- [x] Voice cancellation is owned by the scene exit/disposal lifecycle.
- [x] Same-scene transition is a no-op; unknown ID preserves current scene.
- [x] Enter failure rolls back; disposal is idempotent; cleanup failures still invoke exit.
- [x] Browser regression checks desktop and iPhone 13 emulated Chromium transitions, reset, console/page errors and manager/screen agreement.
- [x] Lint, 66 unit/contract tests, typecheck, build and static export verification pass locally.
- [ ] Exact candidate CI pass.
- [ ] Phase review / independent technical review.

## External reviews still pending

- [ ] Manual screen-reader and accessibility review.
- [ ] Physical iOS/Android device QA.
- [ ] Specialist educational, child-safeguarding and asset-rights review where applicable.
- [ ] Owner phase acceptance and release authorization.

This checklist does not authorize lesson publication, public child-facing release, merge to production or deployment. Production remains HOLD.
