export interface Lot {
  id: string;
  name: string;
  weight: string;
  /** The first bid must be at least this, in rupees. */
  start: number;
  /** Each later bid must be at least this much above the last one. */
  step: number;
  /** The highest bid, and who gave it. Both null before the first bid. */
  price: number | null;
  bidder: string | null;
  closed: boolean;
}

/** What the controls can call. */
export interface Calls {
  bid: (lotId: string, buyer: string, rupees: number) => void;
  close: (lotId: string) => void;
}

export const firstLots: readonly Lot[] = [
  { id: "pomfret", name: "Pomfret", weight: "12 kg", start: 3000, step: 100, price: null, bidder: null, closed: false },
  { id: "prawns", name: "Tiger prawns", weight: "8 kg", start: 2400, step: 50, price: null, bidder: null, closed: false },
  { id: "mackerel", name: "Mackerel", weight: "40 kg", start: 1800, step: 50, price: null, bidder: null, closed: false },
];

export const buyers: readonly string[] = ["Meena", "Salim", "Thomas", "Devi"];

export function leastBid(lot: Lot): number {
  return lot.price === null ? lot.start : lot.price + lot.step;
}

export function rupees(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}
