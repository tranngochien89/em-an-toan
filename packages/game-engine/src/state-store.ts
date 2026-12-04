export type StateReducer<State, Action> = (current: State, action: Action) => State;
export type StateListener = () => void;

function freezeSnapshot<State>(value: State, seen = new WeakSet<object>()): State {
  if (value === null || typeof value !== 'object') return value;
  const object = value as object;
  if (seen.has(object)) return value;
  const prototype = Object.getPrototypeOf(object);
  if (!Array.isArray(object) && prototype !== Object.prototype && prototype !== null) {
    throw new TypeError('Game state snapshots must contain only plain objects and arrays.');
  }
  seen.add(object);
  for (const child of Object.values(object)) freezeSnapshot(child, seen);
  return Object.freeze(object) as State;
}

/** State container only: the supplied reducer remains the single authority for game rules and reset. */
export class GameStateStore<State, Action> {
  private current: State;
  private readonly listeners = new Set<StateListener>();
  private readonly reducer: StateReducer<State, Action>;

  constructor(initialState: () => State, reducer: StateReducer<State, Action>) {
    this.reducer = reducer;
    this.current = freezeSnapshot(initialState());
  }

  getSnapshot = (): State => this.current;
  getServerSnapshot = (): State => this.current;

  subscribe = (listener: StateListener): (() => void) => {
    this.listeners.add(listener);
    let subscribed = true;
    return () => {
      if (!subscribed) return;
      subscribed = false;
      this.listeners.delete(listener);
    };
  };

  dispatch = (action: Action): State => {
    const next = this.reducer(this.current, action);
    if (next === this.current) return this.current;
    this.current = freezeSnapshot(next);
    this.notify();
    return this.current;
  };

  /** Reset is an action handled by the same authoritative reducer, never a parallel reset implementation. */
  reset = (action: Action): State => this.dispatch(action);

  private notify(): void {
    const errors: unknown[] = [];
    for (const listener of [...this.listeners]) {
      if (!this.listeners.has(listener)) continue;
      try {
        listener();
      } catch (error) {
        errors.push(error);
      }
    }
    if (errors.length === 1) throw errors[0];
    if (errors.length > 1) throw new AggregateError(errors, 'Game state subscribers failed.');
  }
}
