export interface Walker {
  name: string;
  village: string;
  note: string;
}

const ROLLS = new Map<string, Walker[]>([
  [
    "chandni-pass",
    [
      { name: "Ritu Bisht", village: "Sarola", note: "" },
      { name: "Zoë D'Souza", village: "Neelgaon, upper lane", note: "own tent" },
      { name: "Anand Kumar", village: "Sarola", note: 'known as "Chhotu"' },
    ],
  ],
  ["moonal-ridge", []],
  ["barfila-lake", [{ name: "Salma Sheikh", village: "Upper Kheri", note: 'says "no onions", please' }]],
]);

/** Everyone who has booked a trek, or undefined when there is no such trek. */
export async function rollOf(slug: string): Promise<Walker[] | undefined> {
  return ROLLS.get(slug);
}
