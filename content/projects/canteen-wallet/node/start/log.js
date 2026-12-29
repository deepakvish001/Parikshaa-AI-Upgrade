// The canteen's paper roll. It is finished. Like every printer, it takes a moment.
import { appendFile } from "node:fs/promises";
import { setTimeout as moment } from "node:timers/promises";

export async function log(text) {
  await moment(20);
  await appendFile("taps.log", `${text}\n`);
}
