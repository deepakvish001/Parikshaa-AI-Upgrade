import { setTimeout as wait } from "node:timers/promises";

// The draw book of the meet office: one draw for each heat, and room for BOOK_ROOM heats.
const room = Number(process.env.BOOK_ROOM);
const book = new Map();

// Writes one draw: { heat, bibs }. A heat that is in the book already gets the new draw.
export async function saveDraw(draw) {
  await wait(30);
  if (!book.has(draw.heat) && book.size >= room) throw new Error(`No room in the book for ${draw.heat}`);
  book.set(draw.heat, { heat: draw.heat, bibs: draw.bibs });
}

// Gives the draw of a heat, or undefined.
export async function readDraw(heat) {
  await wait(5);
  return book.get(heat);
}
