type Listener = (now: any) => void;

export interface Store {
  read(): any;
  change(patch: any): void;
  /** Gives back a function that stops the listening. */
  listen(listener: Listener): () => void;
}

/** Holds one state, and tells the listeners when a field of it really changes. */
export function createStore(start: any): Store {
  let state = start;
  const listeners = new Set<Listener>();

  return {
    read: () => state,
    change(patch) {
      const next = { ...state, ...patch };
      let changed = false;
      for (const key in next) {
        if (next[key] !== state[key]) changed = true;
      }
      if (!changed) return;

      state = next;
      // `state`, not `next`: a listener may have changed it again in the meantime.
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
