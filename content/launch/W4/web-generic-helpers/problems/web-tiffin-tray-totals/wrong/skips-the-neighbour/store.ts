type Listener<S> = (now: S) => void;

export interface Store<S> {
  read(): S;
  change(patch: Partial<S>): void;
  /** Gives back a function that stops the listening. */
  listen(listener: Listener<S>): () => void;
}

/** Holds one state, and tells the listeners when a field of it really changes. */
export function createStore<S>(start: S): Store<S> {
  let state = start;
  const listeners: Listener<S>[] = [];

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
      listeners.push(listener);
      return () => {
        listeners.splice(listeners.indexOf(listener), 1);
      };
    },
  };
}
