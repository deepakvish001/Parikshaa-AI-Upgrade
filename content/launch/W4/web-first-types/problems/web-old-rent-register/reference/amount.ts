/** Is there an amount in this entry? */
export function readable(entry: unknown): boolean {
  if (typeof entry === "number") return !Number.isNaN(entry);
  if (typeof entry === "string") return entry.trim() !== "" && !Number.isNaN(Number(entry));
  return false;
}

/** The rent in an entry that can be read, in rupees. */
export function amount(entry: unknown): number {
  return Number(entry);
}
