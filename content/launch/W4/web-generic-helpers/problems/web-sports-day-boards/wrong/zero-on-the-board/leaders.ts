export function leaders<T>(items: readonly T[], score: (item: T) => number, places: number): T[] {
  const ranked = [...items].sort((a, b) => score(b) - score(a));
  const last = ranked[places - 1];
  return last === undefined ? ranked : ranked.filter((item) => score(item) >= score(last));
}
