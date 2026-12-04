export type EventPayloads = {readonly [event: string]: unknown};
export type EventListener<Payload> = (payload: Payload) => void;

type Subscription<Payload> = {
  event: string;
  scopeId: string;
  listener: EventListener<Payload>;
  active: boolean;
  unsubscribe: () => void;
};

export type EventScope<Events extends EventPayloads> = Readonly<{
  id: string;
  on<Event extends keyof Events & string>(event: Event, listener: EventListener<Events[Event]>): () => void;
  dispose(): void;
}>;

/** Synchronous in-memory event bus. It stores no event history and performs no I/O. */
export class TypedEventBus<Events extends EventPayloads> {
  private readonly listeners = new Map<keyof Events & string, Set<Subscription<Events[keyof Events]>>>();
  private readonly scopes = new Map<string, Set<Subscription<Events[keyof Events]>>>();
  private disposedScopes = new Set<string>();

  on<Event extends keyof Events & string>(event: Event, listener: EventListener<Events[Event]>): () => void {
    return this.subscribe(event, listener, 'global');
  }

  createScope(id: string): EventScope<Events> {
    if (!id.trim()) throw new Error('Event scope id must not be empty.');
    if (id === 'global') throw new Error('The global event scope is reserved.');
    if (this.scopes.has(id)) throw new Error(`Event scope already active: ${id}`);
    this.disposedScopes.delete(id);
    this.scopes.set(id, new Set());
    let disposed = false;
    return {
      id,
      on: (event, listener) => {
        if (disposed) throw new Error(`Event scope is disposed: ${id}`);
        return this.subscribe(event, listener, id);
      },
      dispose: () => {
        if (disposed) return;
        disposed = true;
        this.disposeScope(id);
      }
    };
  }

  emit<Event extends keyof Events & string>(event: Event, payload: Events[Event]): void {
    const current = this.listeners.get(event);
    if (!current?.size) return;
    const errors: unknown[] = [];
    for (const subscription of [...current]) {
      if (!subscription.active) continue;
      try {
        subscription.listener(payload as Events[keyof Events]);
      } catch (error) {
        errors.push(error);
      }
    }
    if (errors.length === 1) throw errors[0];
    if (errors.length > 1) throw new AggregateError(errors, `Listeners for ${event} failed.`);
  }

  listenerCount<Event extends keyof Events & string>(event?: Event): number {
    if (event !== undefined) return this.listeners.get(event)?.size ?? 0;
    let count = 0;
    for (const group of this.listeners.values()) count += group.size;
    return count;
  }

  clear(): void {
    for (const subscriptions of [...this.scopes.values()]) {
      for (const subscription of [...subscriptions]) subscription.unsubscribe();
    }
    for (const subscriptions of [...this.listeners.values()]) {
      for (const subscription of [...subscriptions]) subscription.unsubscribe();
    }
  }

  private subscribe<Event extends keyof Events & string>(
    event: Event,
    listener: EventListener<Events[Event]>,
    scopeId: string
  ): () => void {
    if (this.disposedScopes.has(scopeId)) throw new Error(`Event scope is disposed: ${scopeId}`);
    const listeners = this.listeners.get(event) ?? new Set<Subscription<Events[keyof Events]>>();
    const duplicate = [...listeners].find(item => item.active && item.scopeId === scopeId && item.listener === listener);
    if (duplicate) return duplicate.unsubscribe;

    const subscription: Subscription<Events[keyof Events]> = {
      event,
      scopeId,
      listener: listener as EventListener<Events[keyof Events]>,
      active: true,
      unsubscribe: () => {
        if (!subscription.active) return;
        subscription.active = false;
        this.listeners.get(event)?.delete(subscription);
        if (this.listeners.get(event)?.size === 0) this.listeners.delete(event);
        this.scopes.get(scopeId)?.delete(subscription);
      }
    };
    listeners.add(subscription);
    this.listeners.set(event, listeners);
    if (scopeId !== 'global') {
      const scoped = this.scopes.get(scopeId);
      if (!scoped) throw new Error(`Unknown event scope: ${scopeId}`);
      scoped.add(subscription);
    }
    return subscription.unsubscribe;
  }

  private disposeScope(id: string): void {
    const subscriptions = this.scopes.get(id);
    this.scopes.delete(id);
    this.disposedScopes.add(id);
    if (!subscriptions) return;
    for (const subscription of [...subscriptions]) subscription.unsubscribe();
  }
}

/** Ephemeral engine lifecycle events contain scene/asset IDs only; never learner identity or progress. */
export type GameEngineEvents = {
  'scene:will-enter': {from: string | null; to: string};
  'scene:entered': {id: string};
  'scene:exited': {id: string};
  'asset:ready': {id: string};
};
