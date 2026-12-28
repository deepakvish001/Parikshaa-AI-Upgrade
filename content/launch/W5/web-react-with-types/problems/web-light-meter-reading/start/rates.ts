export interface Connection {
  id: string;
  label: string;
  /** Paid each month, also when nothing was used. */
  fixed: number;
  perUnit: number;
}

export const connections: readonly Connection[] = [
  { id: "home", label: "Home", fixed: 50, perUnit: 4 },
  { id: "shop", label: "Shop", fixed: 120, perUnit: 8 },
  { id: "mill", label: "Flour mill", fixed: 200, perUnit: 6 },
];

/** The bill in rupees, for the units used and the id of a connection. */
export function amountFor(units: number, id: string): number {
  const found = connections.find((connection) => connection.id === id);
  return found ? found.fixed + units * found.perUnit : 0;
}
