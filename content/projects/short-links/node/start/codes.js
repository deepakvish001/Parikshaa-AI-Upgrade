// The box of short codes. It is finished. A draw takes a moment, and the box forgets what it gave out: some codes come twice.
import { setTimeout as moment } from "node:timers/promises";

let draws = 0;

export const codes = {
  async draw() {
    const n = draws++;
    await moment(20);
    return `nb-${101 + Math.floor((n * 2) / 3)}`;
  },
};
