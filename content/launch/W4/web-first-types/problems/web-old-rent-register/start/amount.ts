/** Is there an amount in this entry? */
export function readable(entry: any): boolean {
  return entry.length !== 0;
}

/** The rent in an entry that can be read, in rupees. */
export function amount(entry: any): number {
  return entry;
}
