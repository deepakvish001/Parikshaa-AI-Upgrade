import type { ReactNode } from "react";
import { clothOf } from "./cloth";
import type { Basket } from "./cloth";

export function BasketProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function useBasket(): Basket {
  // A basket that nobody can put anything into.
  return {
    lines: [],
    leftOf: (id) => clothOf(id).roll,
    change: () => {},
    remove: () => {},
    removed: null,
    undo: () => {},
    bill: { cloth: 0, rebate: 0, pay: 0 },
  };
}
