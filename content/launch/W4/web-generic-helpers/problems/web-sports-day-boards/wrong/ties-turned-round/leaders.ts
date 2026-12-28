export function leaders<T>(items: readonly T[], score: (item: T) => number, places: number): T[] {
  const ranked = items.filter((item) => score(item) > 0).sort((a, b) => score(a) - score(b)).reverse();
  const last = ranked[places - 1];
  return last === undefined ? ranked : ranked.filter((item) => score(item) >= score(last));
}
