export interface BangleSet {
  name: string;
  price: number;
  /** Sets left in the shop. 0: sold out. */
  left: number;
}

export const colours: readonly string[] = ["Maroon", "Bottle green", "Haldi yellow", "Rani pink"];

export const sets: readonly BangleSet[] = [
  { name: "Bridal lac", price: 450, left: 0 },
  { name: "Daily glass", price: 60, left: 12 },
  { name: "Mirror work", price: 180, left: 0 },
  { name: "Kundan", price: 900, left: 3 },
  { name: "Oxidised", price: 150, left: 5 },
  { name: "Silk thread", price: 80, left: 0 },
];
