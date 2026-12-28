/** The first `places` items by score, highest first; equal scores keep their order, and a tie at the last place is kept whole. */
export function leaders<T>(items: readonly T[], score: (item: T) => number, places: number): T[] {
  const ranked = items.filter((item) => score(item) > 0).sort((a, b) => score(b) - score(a));
  const last = ranked[places - 1];
  return last === undefined ? ranked : ranked.filter((item) => score(item) >= score(last));
}
