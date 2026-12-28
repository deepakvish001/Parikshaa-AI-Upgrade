export type BillRule = (price: number, glasses: number, beforeNoon: boolean) => number;

export interface Offer {
  name: string;
  bill: BillRule;
}

export interface Choice {
  name: string;
  pay: number;
}

/** The offer with the smallest bill, or the full price when no offer is smaller. */
export function bestOffer(offers: readonly Offer[], price: number, glasses: number, beforeNoon: boolean): Choice {
  let best: Choice = { name: "Full price", pay: price * glasses };
  for (const offer of offers) {
    const pay = Math.max(0, offer.bill(price, glasses, beforeNoon));
    if (pay <= best.pay) best = { name: offer.name, pay };
  }
  return best;
}
