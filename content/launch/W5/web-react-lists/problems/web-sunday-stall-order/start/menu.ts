export interface Dish {
  id: string;
  name: string;
  /** Rupees a plate. */
  price: number;
}

export const menu: readonly Dish[] = [
  { id: "poha", name: "Poha", price: 30 },
  { id: "idli", name: "Idli", price: 40 },
  { id: "vada-pav", name: "Vada pav", price: 20 },
  { id: "dhokla", name: "Dhokla", price: 35 },
];
