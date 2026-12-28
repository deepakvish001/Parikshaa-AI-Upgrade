export type Spice = "mild" | "medium" | "hot";

export interface Order {
  tiffins: number;
  /** In each tiffin. */
  rotis: number;
  spice: Spice;
  sweet: boolean;
  /** Rupees for bringing it. 0 from 4 tiffins on. */
  delivery: number;
}

export const START: Order = { tiffins: 1, rotis: 4, spice: "medium", sweet: false, delivery: 30 };

/** One tiffin is ₹60, a roti ₹5, a sweet ₹20. */
export function total(order: Order): number {
  const each = 60 + order.rotis * 5 + (order.sweet ? 20 : 0);
  return order.tiffins * each + order.delivery;
}
