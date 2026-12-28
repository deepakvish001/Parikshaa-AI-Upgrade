// Both take a list of anything at all. Does each need a `T`? And what must an item have, at the least?
export function late<T>(items: readonly T[], today: string): T[] {
  return [...items];
}

export function leftToPay<T>(items: readonly T[]): number {
  return 0;
}
