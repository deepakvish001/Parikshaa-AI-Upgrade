// Sends a receipt to the student's phone. It is finished. A message takes a moment, and it cannot be called back.
import { appendFile, readFile } from "node:fs/promises";
import { setTimeout as moment } from "node:timers/promises";

export const receipts = {
  async send(payment, amount) {
    await moment(20);
    await appendFile("receipts.txt", `${payment} ${amount}\n`);
  },
  /** For the checks: every receipt that ever went out. */
  async sent() {
    const text = await readFile("receipts.txt", "utf8").catch(() => "");
    return text.split("\n").filter((line) => line !== "");
  },
};
