/** Is there an amount in this entry? */
export function readable(entry: unknown): boolean {
  if (typeof entry === "number") return !Number.isNaN(entry);
  if (typeof entry === "string") return !Number.isNaN(parseFloat(entry));
  return false;
}

/** The rent in an entry that can be read, in rupees. */
export function amount(entry: unknown): number {
  return typeof entry === "string" ? parseFloat(entry) : Number(entry);
}
