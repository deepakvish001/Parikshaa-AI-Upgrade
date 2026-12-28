const newNames = new Map([
  ["sleeping", "bedroom"],
  ["blankets", "quilts"],
  ["carpets", "durries"],
]);

/** The name a shelf has today. A name that never changed comes back as it is. */
export function nameToday(slug: string): string {
  return newNames.get(slug) ?? slug;
}

/** Where the shelf of this week stands. The fair chooses another one every Monday. */
export const shelfOfTheWeek = "/craft/floor/durries/jamakkalam";
