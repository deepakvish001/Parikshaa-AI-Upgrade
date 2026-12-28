import { closeSync, openSync, writeSync } from "node:fs";

// A reading every 20 seconds, for a whole year.
const READINGS = 4320;

// The red days of the year: the first day of each run, and its length.
const RUNS = [
  ["2026-02-03", 2], ["2026-06-13", 5], ["2026-06-19", 6], ["2026-06-26", 7], ["2026-07-04", 6], ["2026-07-11", 7], ["2026-07-19", 9],
  ["2026-07-29", 5], ["2026-08-04", 8], ["2026-08-13", 6], ["2026-08-20", 7], ["2026-08-28", 5], ["2026-09-03", 4],
];

const DAY = 24 * 60 * 60 * 1000;
const isRed = (time) => RUNS.some(([from, days]) => time >= Date.parse(from) && time < Date.parse(from) + days * DAY);

export function writeYear(file) {
  const out = openSync(file, "w");
  for (let d = 0; d < 365; d += 1) {
    const time = Date.parse("2026-01-01") + d * DAY;
    let text = `day ${new Date(time).toISOString().slice(0, 10)}\n`;
    const redAt = isRed(time) ? (d * 997) % READINGS : -1;
    for (let i = 0; i < READINGS; i += 1) {
      text += i === redAt ? `${1 + (d % 30)}\n` : `${-(60 + ((d * 37 + i * 7) % 180))}\n`;
    }
    writeSync(out, text);
  }
  closeSync(out);
}
