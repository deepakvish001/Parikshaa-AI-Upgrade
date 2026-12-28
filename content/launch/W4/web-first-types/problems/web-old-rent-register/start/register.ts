/**
 * The old computer kept every entry as it was typed: a number here, a text there.
 * Nobody knows what comes next, so its type is `any`: the compiler asks nothing.
 */
export const ground: [string, any][] = [
  ["Room 1", 1200],
  ["Room 2", "1450"],
  ["Room 3", "  900 "],
  ["Room 4", ""],
];

export const first: [string, any][] = [
  ["Room 5", 0],
  ["Room 6", null],
  ["Room 7", true],
  ["Room 8", "paid by hand"],
  ["Room 9", "1100"],
];

export const terrace: [string, any][] = [
  ["Room 10", "   "],
  ["Room 11", "800 and a sack of rice"],
  ["Room 12", NaN],
  ["Room 13", 650],
];
