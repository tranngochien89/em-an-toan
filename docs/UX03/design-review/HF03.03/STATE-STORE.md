# HF03.03 — Shared Game State Store Candidate

## Architecture

`@eat/game-engine` now exports `GameStateStore<State, Action>`. The store accepts an initial-state factory and the existing authoritative reducer. It does not implement navigation, scoring, validation, completion rules or reset rules of its own.

UX03's runtime and adult review screens both use this store with the existing `ux03-model.ts` `reduce` function. `useSyncExternalStore` subscribes React to immutable snapshots. Dispatch is synchronous; unchanged reducer results do not notify subscribers. The reset convenience method forwards a reset action to the same reducer.

## Contract

- Initial and next snapshots are recursively frozen plain objects/arrays. Unsupported mutable class instances (for example `Date`, `Map`, or `Set`) are rejected.
- A transition is committed only after the reducer returns and the resulting snapshot passes the freeze contract. A reducer exception or invalid snapshot leaves the prior snapshot active.
- Returning the identical object means no state change and does not notify.
- Subscriber notifications use a stable listener snapshot, skip listeners unsubscribed before their turn, and continue after callback errors. Errors are surfaced after delivery; the state transition remains committed.
- Subscriptions return idempotent cleanup functions.
- `reset(action)` is only a named dispatch path; the supplied reducer remains responsible for reset semantics.
- No persistence, networking, analytics, learner identity or additional correctness engine is introduced.

## Validation

See `evidence/state-store-test.txt`, `evidence/browser-runtime-regression.txt` and `evidence/npm-run-check.log`. Unit tests exercise snapshots, immutable data, reducer delegation, no-op suppression, reset, invalid snapshot rejection, reducer mutation failure, unsubscribe and subscriber errors. Existing UX03 E2E covers runtime screens, observation, journal, collection and reset on desktop and mobile after integration.

## Review-only status

The store is technical infrastructure for the adult preview. Owner phase acceptance, manual accessibility, physical-device QA, safeguarding, lesson and rights review remain separate. Production remains HOLD.
