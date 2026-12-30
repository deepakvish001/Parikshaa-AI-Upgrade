// Brings messages to phones. It is finished. A message takes a moment, and the line is not a good one.
import { appendFileSync, readFileSync } from "node:fs";
import { setTimeout as moment } from "node:timers/promises";

const delivered = () => {
  try {
    return readFileSync("sent.txt", "utf8").split("\n").filter((line) => line !== "").map((line) => JSON.parse(line));
  } catch {
    return [];
  }
};
const keys = new Set(delivered().map((message) => message.key));
let trouble = {};

export const gateway = {
  /** Delivers `lines` to a person. A key it has delivered before is not delivered again. */
  async send(key, person, lines) {
    await moment(20);
    if (trouble.broken === person) throw new Error("the line broke, nothing was delivered");
    if (!keys.has(key)) {
      keys.add(key);
      appendFileSync("sent.txt", `${JSON.stringify({ key, person, lines })}\n`);
    }
    if (trouble.lost === person) throw new Error("no answer came back");
  },
  /** For the checks: `broken` is a person nothing reaches, `lost` one whose phone gets it but whose answer never comes. */
  plan(asked) {
    trouble = asked;
  },
  /** For the checks: what reached the phones, oldest first. */
  sent: (person) => delivered().filter((message) => message.person === person).map((message) => message.lines),
};
