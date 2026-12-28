export function readable(entry: number): boolean {
  return !Number.isNaN(entry);
}

export function amount(entry: number): number {
  return entry;
}
