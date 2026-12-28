import type { Piece } from "./bundle";

/** What each customer brought, in the order it was counted. Nobody may change these lists. */
export const bedi: readonly Piece[] = [
  { name: "Shirt", count: 5, rate: 8 },
  { name: "Cotton saree", count: 2, rate: 30 },
  { name: "Pillow cover", count: 4, rate: 5 },
  { name: "Kurta", count: 3, rate: 12 },
];

export const kurian: readonly Piece[] = [
  { name: "Bedsheet", count: 2, rate: 15 },
  { name: "Lungi", count: 3, rate: 9 },
  { name: "Shirt", count: 6, rate: 9 },
  { name: "Silk dupatta", count: 1, rate: 40 },
];
