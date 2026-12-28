import { readFileSync } from "node:fs";

// The archive counts how many readings it gives between two turns of the loop.
export function openArchive(onTurn = () => {}) {
  const { length, base, storms } = JSON.parse(readFileSync("archive.json", "utf8"));
  let stretch = 0;
  let longest = 0;
  let given = 0;

  // Whenever the loop comes round, to its timers or to its immediates, the count begins again.
  const turn = () => {
    stretch = 0;
    onTurn();
  };
  const timer = () => {
    turn();
    setTimeout(timer, 0).unref();
  };
  const immediate = () => {
    turn();
    setImmediate(immediate).unref();
  };
  setTimeout(timer, 0).unref();
  setImmediate(immediate).unref();

  return {
    length,
    at(day) {
      if (!Number.isInteger(day) || day < 0 || day >= length) throw new RangeError(`no day ${day} in the archive`);
      given += 1;
      stretch += 1;
      longest = Math.max(longest, stretch);
      const storm = storms.find(({ from, days }) => day >= from && day < from + days);
      return storm ? storm.mm : (day * day + 7 * day) % base;
    },
    get given() {
      return given;
    },
    get longest() {
      return longest;
    },
  };
}
