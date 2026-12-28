export type Order = "up" | "down";

/** A price of 0 is a gift from the nursery. `null` means sold out. */
export type Price = number | null;

export interface Plant {
  name: string;
  height: number;
  price: Price;
}

export interface Supply {
  item: string;
  kilos: number;
  cost: Price;
}

export const plants: readonly Plant[] = [
  { name: "Money plant", height: 35, price: 120 },
  { name: "Jasmine", height: 45, price: null },
  { name: "Snake plant", height: 100, price: 950 },
  { name: "Tulsi", height: 20, price: 0 },
  { name: "Areca palm", height: 90, price: 450 },
  { name: "Curry leaf", height: 45, price: null },
  { name: "Rose", height: 35, price: 90 },
  { name: "Hibiscus", height: 60, price: 120 },
];

export const supplies: readonly Supply[] = [
  { item: "Red soil", kilos: 10, cost: 60 },
  { item: "Clay pot", kilos: 2, cost: 80 },
  { item: "Compost", kilos: 5, cost: null },
  { item: "Hanging basket", kilos: 1, cost: 150 },
];
