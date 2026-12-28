import { setImmediate as nextTurn } from "node:timers/promises";

const READINGS_A_TURN = 1000;
const HANDS = 3;

export async function wettestRun(archive, days, signal) {
  signal?.throwIfAborted();
  if (days > archive.length) return null;

  let total = 0;
  let best = null;
  let readings = 0;
  for (let day = 0; day < archive.length; day += 1) {
    // One step of the search reads twice: the day that comes in and the day that goes out.
    if (readings + 2 > READINGS_A_TURN) {
      await nextTurn();
      signal?.throwIfAborted();
      readings = 0;
    }
    total += archive.at(day);
    if (day >= days) total -= archive.at(day - days);
    readings += 2;
    const from = day - days + 1;
    if (from >= 0 && (best === null || total > best.total)) best = { from, total };
  }
  return best;
}

export async function sealMonths(pages, seal) {
  const answers = new Array(pages.length);
  let next = 0;

  async function hand() {
    while (next < pages.length) {
      const place = next;
      next += 1;
      answers[place] = await seal(pages[place]);
    }
  }

  await Promise.all(Array.from({ length: HANDS }, hand));
  return answers;
}
