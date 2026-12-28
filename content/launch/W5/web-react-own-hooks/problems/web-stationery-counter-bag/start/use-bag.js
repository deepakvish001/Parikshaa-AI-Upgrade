import { useState } from "react";
import { things } from "./things";

/** One bag: how many of each thing are in it, by the thing's id, and what a person can do with it. */
export function useBag() {
  const [bag, setBag] = useState({});

  const change = (id, by) => setBag((was) => ({ ...was, [id]: (was[id] ?? 0) + by }));

  return {
    bag,
    count: things.reduce((sum, thing) => sum + (bag[thing.id] ?? 0), 0),
    total: things.reduce((sum, thing) => sum + (bag[thing.id] ?? 0) * thing.price, 0),
    putIn: (id) => change(id, 1),
    takeOut: (id) => change(id, -1),
    empty: () => setBag({}),
  };
}
