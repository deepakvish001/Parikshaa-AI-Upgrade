import { once } from "node:events";
import { hireHand } from "./hands.js";
import { countLines } from "./reader.js";

const MOST_HANDS = 3;
const WORTH_A_HAND = 100_000; // bytes in the whole order

function readHere({ name, dots }) {
  try {
    return { name, lines: countLines(dots) };
  } catch (error) {
    return { name, error: error.message };
  }
}

// The pages' results in the pages' order: { name, lines } or { name, error }.
export async function readPages(pages) {
  const bytes = pages.reduce((sum, { dots }) => sum + dots.byteLength, 0);
  if (bytes < WORTH_A_HAND) return pages.map(readHere);

  const results = [];
  let next = 0;

  // One hand's day: take the next page, read it, take the next, until none is left.
  async function work() {
    let hand;
    while (next < pages.length) {
      const place = next;
      next += 1;
      const { name, dots } = pages[place];
      hand ??= hireHand();
      try {
        hand.postMessage(dots, [dots.buffer]);
        const [lines] = await once(hand, "message");
        results[place] = { name, lines };
      } catch (error) {
        results[place] = { name, error: error.message };
        hand = undefined; // It ended with its error. The next page needs a new one.
      }
    }
    await hand?.terminate();
  }

  await Promise.all(Array.from({ length: pages.length }, work));
  return results;
}
