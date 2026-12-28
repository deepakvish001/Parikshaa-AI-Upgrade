type Listener<S> = (now: S) => void;

export interface Store<S> {
  read(): S;
  change(patch: Partial<S>): void;
  /** Gives back a function that stops the listening. */
  listen(listener: Listener<S>): () => void;
}

/** Holds one state, and tells the listeners when a field of it really changes. */
export function createStore<S extends object>(start: S): Store<S> {
  const state = start;
  const listeners = new Set<Listener<S>>();

  return {
    read: () => state,
    change(patch) {
      let changed = false;
      for (const key in patch) {
        if (patch[key] !== state[key]) changed = true;
      }
      if (!changed) return;

      Object.assign(state, patch);
      for (const listener of listeners) listener(state);
    },
    listen(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
