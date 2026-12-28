// The types say only "something": main.ts loses the names and the points on the way.
export function leaders(items: readonly unknown[], score: (item: unknown) => number, places: number): unknown[] {
  return items.slice(0, places);
}
