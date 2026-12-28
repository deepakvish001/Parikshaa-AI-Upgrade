import type { Order } from "./data";

/** The rows sorted by one of their fields. Equal rows keep their order, and an empty field comes last both ways. */
export function sortBy<T>(rows: readonly T[], key: any, order: Order): T[] {
  const before = order === "up" ? -1 : 1;
  return [...rows].sort((a: any, b: any) => {
    const x = a[key];
    const y = b[key];
    if (x === y) return 0;
    if (x == null) return 1;
    if (y == null) return -1;
    return x < y ? before : -before;
  });
}
