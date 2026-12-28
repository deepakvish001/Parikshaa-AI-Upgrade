import { createContext, useContext, useReducer } from "react";
import type { ReactNode } from "react";
import { clothOf } from "./cloth";
import type { Basket, Line } from "./cloth";

interface State {
  lines: readonly Line[];
  /** The row that went last, and the basket as it was before. */
  gone: { line: Line; before: readonly Line[] } | null;
}

type Action =
  | { type: "changed"; id: string; by: number }
  | { type: "removed"; id: string }
  | { type: "undone" };

function reduce(state: State, action: Action): State {
  if (action.type === "undone") return state.gone ? { lines: [...state.lines, state.gone.line], gone: null } : state;

  const { lines } = state;
  const line = lines.find((one) => one.id === action.id);
  const metres = action.type === "removed" ? 0 : (line?.metres ?? 0) + action.by;

  if (metres > clothOf(action.id).roll) return state;
  if (metres <= 0) {
    return line ? { lines: lines.filter((one) => one !== line), gone: { line, before: lines } } : state;
  }
  const next: Line = { id: action.id, metres };
  return { lines: line ? lines.map((one) => (one === line ? next : one)) : [...lines, next], gone: null };
}

function billOf(lines: readonly Line[]): Basket["bill"] {
  // Whole paise, so nothing is lost on the way.
  const cloth = lines.reduce((sum, line) => sum + Math.round(clothOf(line.id).price * 100) * line.metres, 0);
  const rebate = cloth >= 1000_00 ? Math.floor(cloth / 10_00) * 100 : 0;
  return { cloth, rebate, pay: cloth - rebate };
}

const BasketContext = createContext<Basket | null>(null);

export function BasketProvider({ children }: { children: ReactNode }) {
  const [{ lines, gone }, send] = useReducer(reduce, { lines: [], gone: null });
  const basket: Basket = {
    lines,
    leftOf: (id) => clothOf(id).roll - (lines.find((line) => line.id === id)?.metres ?? 0),
    change: (id, by) => send({ type: "changed", id, by }),
    remove: (id) => send({ type: "removed", id }),
    removed: gone?.line ?? null,
    undo: () => send({ type: "undone" }),
    bill: billOf(lines),
  };
  return <BasketContext value={basket}>{children}</BasketContext>;
}

export function useBasket(): Basket {
  const basket = useContext(BasketContext);
  if (!basket) throw new Error("useBasket needs a <BasketProvider> around it.");
  return basket;
}
