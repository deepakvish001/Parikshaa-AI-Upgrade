import { readFile } from "node:fs/promises";
import { setImmediate as nextTurn } from "node:timers/promises";

/** How many books have been taken in the last reading, and whether it came to its end. */
export const progress = { taken: 0, ended: false };

/**
 * All the books of the market, one after another: `for await (const book of readBooks())`.
 * With BREAKS_AFTER=2 the reading breaks after two books, as it does when a stall's phone goes off.
 */
export async function* readBooks() {
  const breaksAfter = Number(process.env.BREAKS_AFTER ?? Infinity);
  const books = JSON.parse(await readFile("books.json", "utf8"));
  progress.taken = 0;
  progress.ended = false;

  for (const book of books) {
    await nextTurn();
    if (progress.taken === breaksAfter) throw new Error("stall-7 does not answer");
    progress.taken += 1;
    yield book;
  }
  progress.ended = true;
}
