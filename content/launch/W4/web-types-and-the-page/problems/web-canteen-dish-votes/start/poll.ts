/** How the vote stands: the dish this person has chosen, and the votes for every dish. */
export interface Poll {
  mine: string | null;
  counts: Record<string, number>;
}

const counts: Record<string, number> = { "Rajma chawal": 18, "Masala dosa": 24, "Veg biryani": 9, "Pav bhaji": 0 };
let mine: string | null = null;

function add(dish: string, votes: number): void {
  const before = counts[dish];
  if (before === undefined) throw new Error(`There is no dish called "${dish}".`);
  counts[dish] = before + votes;
}

/** Vote for a dish. A vote for another dish moves; the same dish again takes the vote back. */
export function press(dish: string): Poll {
  const old = mine;
  add(dish, old === dish ? -1 : 1);
  if (old !== null && old !== dish) add(old, -1);
  mine = old === dish ? null : dish;
  return { mine, counts: { ...counts } };
}
