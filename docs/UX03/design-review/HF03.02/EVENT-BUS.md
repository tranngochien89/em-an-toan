# HF03.02 — Typed Game Event Bus Candidate

## API

`@eat/game-engine` exports `TypedEventBus<Events>`, `EventScope`, and the `GameEngineEvents` payload map. Consumers select an event key and receive its declared payload type; unknown keys and malformed payloads are rejected by package typecheck.

```ts
const bus = new TypedEventBus<GameEngineEvents>();
const screen = bus.createScope('screen:S04');
const unsubscribe = screen.on('scene:entered', ({id}) => renderScene(id));
bus.emit('scene:entered', {id: 'S04'});
unsubscribe();
screen.dispose();
```

## Lifetime and dispatch rules

- Subscriptions are synchronous and in-memory. The bus keeps no event history, queue, persistence, network transport or telemetry.
- A scope groups related subscriptions and removes all of them on `dispose()`. Disposing twice is safe. A disposed scope handle cannot subscribe again; its identifier may be reused by a new scope.
- Re-subscribing the same callback to the same event in the same scope returns the existing idempotent unsubscribe function. Separate scopes retain independent lifetimes.
- Dispatch uses a stable listener snapshot. Unsubscribing a pending callback during dispatch prevents its call; listeners added during dispatch wait until the next emission.
- A throwing callback does not prevent remaining listeners from running. Errors are reported after dispatch (as the original error or an `AggregateError`).
- The built-in engine map contains only ephemeral scene and asset IDs. It has no learner identity, answer, progress or safety-content payload.

## Validation

See `evidence/event-bus-test.txt` and the CI run attached to Issue #41. Six runtime tests exercise typed delivery, scope cleanup/reuse, duplicate listeners, independent scopes, unsubscribe, dispatch snapshots and callback failure handling. `event-bus.contract.ts` is part of the package TypeScript build and contains compile-time negative assertions for invalid event keys/payloads.

## Review-only boundary

This is infrastructure code for adult technical review. It does not publish content, write learner progress, add remote analytics, change safeguarding or release policy, or authorize production. Production remains HOLD.
