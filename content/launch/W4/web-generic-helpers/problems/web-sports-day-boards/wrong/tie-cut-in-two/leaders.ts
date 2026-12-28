export function leaders<T>(items: readonly T[], score: (item: T) => number, places: number): T[] {
  return [...items]
    .filter((item) => score(item) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, places);
}
