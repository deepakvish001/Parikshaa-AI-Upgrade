export interface Cloth {
  id: string;
  name: string;
  /** Rupees a metre. */
  price: number;
  /** Metres on the roll when the shop opens. */
  roll: number;
}

export const cloths: readonly Cloth[] = [
  { id: "plain", name: "Plain white", price: 207.2, roll: 5 },
  { id: "indigo", name: "Indigo check", price: 390.4, roll: 3 },
  { id: "madder", name: "Madder red", price: 264.5, roll: 1.5 },
  { id: "mustard", name: "Mustard stripe", price: 318.8, roll: 2 },
];

export interface Line {
  id: string;
  metres: number;
}

/** What useBasket gives to every part of the shop. */
export interface Basket {
  /** In the order in which the cloths were first put in. */
  lines: readonly Line[];
  /** Metres still on the roll. */
  leftOf: (id: string) => number;
  /** by is 0.5 or -0.5 metres. */
  change: (id: string, by: number) => void;
  remove: (id: string) => void;
  /** The row that Undo would bring back, if there is one. */
  removed: Line | null;
  undo: () => void;
  /** All three in paise: 100 paise are 1 rupee. */
  bill: { cloth: number; rebate: number; pay: number };
}

export function clothOf(id: string): Cloth {
  const cloth = cloths.find((one) => one.id === id);
  if (!cloth) throw new Error(`There is no cloth ${id}`);
  return cloth;
}

/** 117120 paise is "₹1,171.20". */
export function rupees(paise: number): string {
  return "₹" + (paise / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
