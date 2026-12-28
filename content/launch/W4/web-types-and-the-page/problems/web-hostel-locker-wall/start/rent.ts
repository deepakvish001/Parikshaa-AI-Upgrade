export interface Locker {
  number: number;
  /** Rupees a month. */
  rent: number;
}

/** The line below the wall. The lockers are named in the order they come in. */
export function pickedText(lockers: Locker[]): string {
  if (lockers.length === 0) return "No locker picked.";
  const total = lockers.reduce((sum, locker) => sum + locker.rent, 0);
  const names = lockers.map((locker) => locker.number).join(", ");
  return `${lockers.length === 1 ? "Locker" : "Lockers"} ${names}: ₹${total} a month`;
}
