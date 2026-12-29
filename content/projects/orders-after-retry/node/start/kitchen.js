// The kitchen. It is finished. It answers after a moment, and what it has begun to cook it cannot take back.
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { setTimeout as moment } from "node:timers/promises";

let open = true;

export const kitchen = {
  /** Hands an order in. False if the kitchen is closed: then nothing is cooked. */
  async cook(text) {
    await moment(100);
    if (!open) return false;
    appendFileSync("kitchen.txt", `${text}\n`);
    return true;
  },

  // For the server.
  setOpen: (isOpen) => void (open = isOpen),
  cooked: () => (existsSync("kitchen.txt") ? readFileSync("kitchen.txt", "utf8").trimEnd().split("\n") : []),
};
