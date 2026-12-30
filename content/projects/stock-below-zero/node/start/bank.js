// The bank. It is finished. It takes a moment, and what it took it does not give back by itself.
import { setTimeout as moment } from "node:timers/promises";

const charges = [];

export const bank = {
  /** Takes the money for a hold. False if the card has too little. */
  async charge(card, hold) {
    await moment(20);
    if (card.startsWith("empty-")) return false;
    charges.push(hold);
    return true;
  },
  charges: () => charges,
};
