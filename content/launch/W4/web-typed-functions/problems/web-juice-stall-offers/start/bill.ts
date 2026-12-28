// This says: a rule is handed nothing. The rules in offers.ts need more than that.
export type BillRule = () => number;

export interface Offer {
  name: string;
  bill: BillRule;
}

export interface Choice {
  name: string;
  pay: number;
}

export function bestOffer(offers: readonly Offer[], price: number, glasses: number, beforeNoon: boolean): Choice {
  return { name: "Full price", pay: price * glasses };
}
