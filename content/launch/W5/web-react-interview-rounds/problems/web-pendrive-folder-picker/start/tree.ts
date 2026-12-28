import type { Item } from "./office";

/** One line of the tree as it is shown now. */
export interface Row {
  readonly item: Item;
  readonly level: number;
}

/** The rows that are shown, from top to bottom. */
export function rowsOf(items: readonly Item[]): readonly Row[] {
  return items.map((item) => ({ item, level: 1 }));
}
