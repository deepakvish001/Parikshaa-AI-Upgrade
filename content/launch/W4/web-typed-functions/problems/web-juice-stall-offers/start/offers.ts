import type { Offer } from "./bill";

/** What hangs on the slate. Each `bill` names only the arguments it needs. */
export const boards: Record<string, readonly Offer[]> = {
  weekday: [
    { name: "Morning ₹5 off a glass", bill: (price, glasses, beforeNoon) => (beforeNoon ? price - 5 : price) * glasses },
    { name: "Every 4th glass free", bill: (price, glasses) => price * (glasses - Math.floor(glasses / 4)) },
    { name: "Drink all you like, ₹120", bill: () => 120 },
  ],
  festival: [
    { name: "First glass free", bill: (price, glasses) => price * (glasses - 1) },
    { name: "₹50 off the bill", bill: (price, glasses) => price * glasses - 50 },
  ],
  rainy: [],
};
