export interface Raider {
  name: string;
  points: number;
}

export interface Stall {
  title: string;
  plates: number;
  price: number;
}

export const raiders: readonly Raider[] = [
  { name: "Suraj", points: 7 },
  { name: "Lakshmi", points: 12 },
  { name: "Bilal", points: 0 },
  { name: "Gurpreet", points: 9 },
  { name: "Anita", points: 7 },
];

export const stalls: readonly Stall[] = [
  { title: "Bhel corner", plates: 40, price: 30 },
  { title: "Lemon soda", plates: 50, price: 20 },
  { title: "Momo cart", plates: 25, price: 40 },
  { title: "Idli hut", plates: 20, price: 50 },
];
