/** Is there an amount in this entry? */
export function readable(entry: unknown): boolean {
  return entry !== "" && !Number.isNaN(Number(entry));
}

/** The rent in an entry that can be read, in rupees. */
export function amount(entry: unknown): number {
  return Number(entry);
}
