import { readFile } from "node:fs/promises";
import { setImmediate as nextTurn } from "node:timers/promises";

const PIECE = 64;
const tapes = JSON.parse(await readFile("tapes.json", "utf8"));

export const recordings = new Map(Object.entries(tapes).map(([id, parts]) => [id, Buffer.from(parts.join(""), "latin1")]));
export const counter = { bytes: 0 };

/** How many bytes the recording has, or undefined when there is no such recording. */
export async function sizeOf(id) {
  await nextTurn();
  return recordings.get(id)?.length;
}

/**
 * The bytes from `from` to `to`, BOTH counted in, the first byte being 0. They come in pieces:
 * `for await (const piece of read("godan", 0, 99))` gives Buffers that make 100 bytes together.
 */
export async function* read(id, from, to) {
  const bytes = recordings.get(id);
  if (!bytes || !Number.isInteger(from) || !Number.isInteger(to) || from < 0 || from > to || to >= bytes.length) {
    throw new RangeError(`No bytes ${from} to ${to} in ${id}`);
  }
  for (let at = from; at <= to; at += PIECE) {
    await nextTurn();
    const piece = bytes.subarray(at, Math.min(at + PIECE, to + 1));
    counter.bytes += piece.length;
    yield piece;
  }
}
