import { readPaper } from "./paper";

// Next.js builds the page and the route handler apart, each with a copy of this file. globalThis is there once.
const shared = globalThis as typeof globalThis & { waiting?: Promise<string[]> };

function names(): Promise<string[]> {
  if (shared.waiting === undefined) {
    // The promise is kept at once, so whoever comes while the paper is being read waits for the same one.
    shared.waiting = readPaper();
    shared.waiting.catch(() => {
      shared.waiting = undefined;
    });
  }
  return shared.waiting;
}

/** Everyone who waits, in order. */
export async function waitingList(): Promise<string[]> {
  return [...(await names())];
}

/** Puts a name at the end, unless it is on the list, and says which place it has. */
export async function join(name: string): Promise<number> {
  const list = await names();
  if (!list.includes(name)) list.push(name);
  return list.indexOf(name) + 1;
}
