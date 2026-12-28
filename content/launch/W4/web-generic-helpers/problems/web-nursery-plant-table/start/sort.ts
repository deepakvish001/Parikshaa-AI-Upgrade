import type { Order } from "./data";

// `key: string` lets every text in, even one that is no field of a row.
export function sortBy<T>(rows: readonly T[], key: string, order: Order): T[] {
  return [...rows];
}
