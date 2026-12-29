// The till of the shop. It is finished. Moving money takes a moment.
import { setTimeout as moment } from "node:timers/promises";

const MOST = 500_000;
let sum = 0;

export const till = {
  /** Takes `paise` from a student. False, and nothing is taken, when it is more than 5,000 rupees. */
  async take(student, paise) {
    await moment(20);
    if (paise > MOST) return false;
    sum += paise;
    return true;
  },
  /** Gives `paise` back to a student. */
  async giveBack(student, paise) {
    await moment(20);
    sum -= paise;
  },
  /** For the checks: what is in the till now. */
  sum: () => sum,
};
