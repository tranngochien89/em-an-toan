export type SceneCleanup = () => void;

export type SceneLifecycle<Context> = Readonly<{
  enter(context: Context): void | SceneCleanup;
  exit?(context: Context): void;
}>;

type ActiveScene<Context> = {
  id: string;
  context: Context;
  lifecycle: SceneLifecycle<Context>;
  cleanup?: SceneCleanup;
};

/** Owns one active scene at a time and makes every transition release the previous scene first. */
export class UX03SceneManager<Context = void> {
  private readonly registry = new Map<string, SceneLifecycle<Context>>();
  private active: ActiveScene<Context> | null = null;
  private destroyed = false;

  get currentId(): string | null {
    return this.active?.id ?? null;
  }

  register(id: string, lifecycle: SceneLifecycle<Context>): void {
    if (this.destroyed) throw new Error('Cannot register a scene after destroy().');
    if (!id.trim()) throw new Error('Scene id must not be empty.');
    if (this.registry.has(id)) throw new Error(`Scene already registered: ${id}`);
    this.registry.set(id, lifecycle);
  }

  transition(id: string, context: Context): boolean {
    if (this.destroyed) throw new Error('Cannot transition after destroy().');
    const lifecycle = this.registry.get(id);
    if (!lifecycle) throw new Error(`Unknown scene: ${id}`);
    if (this.active?.id === id) return false;

    this.leaveActive();
    const next: ActiveScene<Context> = { id, context, lifecycle };
    this.active = next;
    try {
      next.cleanup = lifecycle.enter(context) || undefined;
      return true;
    } catch (enterError) {
      this.active = null;
      try {
        lifecycle.exit?.(context);
      } catch (exitError) {
        throw new AggregateError([enterError, exitError], `Scene ${id} failed to enter and roll back.`);
      }
      throw enterError;
    }
  }

  destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    this.leaveActive();
    this.registry.clear();
  }

  private leaveActive(): void {
    const current = this.active;
    this.active = null;
    if (!current) return;
    const errors: unknown[] = [];
    try {
      current.cleanup?.();
    } catch (error) {
      errors.push(error);
    }
    try {
      current.lifecycle.exit?.(current.context);
    } catch (error) {
      errors.push(error);
    }
    if (errors.length === 1) throw errors[0];
    if (errors.length > 1) throw new AggregateError(errors, `Scene ${current.id} failed to clean up.`);
  }
}
