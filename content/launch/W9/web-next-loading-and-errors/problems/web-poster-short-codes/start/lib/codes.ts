const shared = globalThis as typeof globalThis & { codeBook?: { locked: boolean } };
const book = (shared.codeBook ??= { locked: false });

const CODES = new Map([
  ["CP7", "chandni-pass"],
  ["MR2", "moonal-ridge"],
  ["BL4", "barfila-lake"],
]);

/** The trek of a poster's code, or null when no poster has it. Codes are in capitals. Fails while the book is locked away. */
export async function trekOfCode(code: string): Promise<string | null> {
  await new Promise((resolve) => setTimeout(resolve, 10));
  if (book.locked) throw new Error("the code book is in the drawer of table 3");
  return CODES.get(code) ?? null;
}

export const lockBook = (locked: boolean) => void (book.locked = locked);
