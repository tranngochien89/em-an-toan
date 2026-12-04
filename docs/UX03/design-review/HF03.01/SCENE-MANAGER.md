# HF03.01 — UX03 Scene Manager Candidate

## Outcome

UX03's canonical fifteen-screen state machine now has a lifecycle director in the runtime. The `UX03SceneManager` registers each screen ID once, allows one active scene, releases the outgoing scene before entering the next, and disposes the active scene on unmount. Scene entry/exit behavior is attached to the actual `Experience` screen transitions rather than a disconnected demo.

The active screen manager owns the transition cleanup for local narration. The React runtime remains the authority for the current screen and gameplay state; the manager does not create a second state store. Phaser canvas instances remain component-scoped and continue to use Phaser's own resource lifecycle, with a DOM fallback.

## Lifecycle contract

1. A screen definition is registered under its canonical ID from the existing UX03 screen registry.
2. Entering a different screen runs the previous cleanup callback, then its exit callback, before calling the new screen's enter callback.
3. Entering the current screen again is a no-op.
4. An unknown screen is rejected without discarding the current active screen.
5. An enter failure rolls back through that screen's exit callback and leaves no scene active.
6. `destroy()` releases the active scene once; repeated calls are harmless.
7. Cleanup errors do not prevent the exit callback from running. The manager becomes inactive and surfaces the failure.

## Integration and boundaries

- `apps/web/src/components/ux03/experience.tsx` binds the director to every runtime/review screen state transition and exposes the active canonical ID as `data-scene-manager` for regression checks.
- Screen navigation, scene content, session discovery and gameplay continue to come from `ux03-model.ts` and the current React state.
- Voice is stopped on every screen exit and director disposal.
- No lesson data, approval status, learner identity, remote service or release state is managed by this module.
- The scene manager is an application lifecycle helper; it is not a claim that Phaser now renders all fifteen screens as independent Phaser scenes. Phaser remains an optional visual renderer for map/environment scenes.

## Validation

See `evidence/scene-manager-unit-test.txt`, `evidence/browser-transition-check.json`, and `evidence/scene-manager-map-runtime.png`. Unit tests cover ordered transitions, duplicate/unknown IDs, rollback, idempotent disposal and cleanup failure handling. Browser regression follows canonical screen transitions, checks that the manager's active screen matches every runtime screen, and verifies the reset route returns both to S01.

## Review-only status

This candidate is for adult technical review. This task does not approve HF01 or HF02 art rights, educational content, safeguarding, manual accessibility, physical-device QA, phase acceptance or production release. Production remains HOLD.
