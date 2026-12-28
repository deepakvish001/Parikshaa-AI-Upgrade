import { readFileSync } from "node:fs";

// The software of the stopwatch box, as it came with the box.
const box = JSON.parse(readFileSync("lanes.json", "utf8"));

// The lanes that the box has: [1, 2, 3, …]
export const lanes = Object.keys(box).map(Number);

// Reads the clock of one lane. After a moment it calls done(error) or done(null, text).
// A clock whose button sticks calls done twice.
export function read(lane, done) {
  setTimeout(() => {
    const { fault, text, sticks } = box[lane];
    const ring = () => (fault ? done(new Error(fault)) : done(null, text));
    ring();
    if (sticks) ring();
  }, 20);
}

// "12.48" is 12480, "1:02.35" is 62350. Throws an error for a text that is no time.
export function toMs(text) {
  const parts = /^(?:(\d+):)?(\d{1,2})\.(\d{2})$/.exec(text);
  if (parts === null) throw new Error(`Not a time: ${text}`);
  const [, minutes = 0, seconds, hundredths] = parts;
  return Number(minutes) * 60000 + Number(seconds) * 1000 + Number(hundredths) * 10;
}
