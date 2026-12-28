// The types say only "some object": main.ts cannot read one field of the order.
export interface Store {
  read(): object;
  change(patch: object): void;
  listen(listener: (now: object) => void): () => void;
}

export function createStore(start: object): Store {
  return {
    read: () => start,
    change() {},
    listen: () => () => {},
  };
}
