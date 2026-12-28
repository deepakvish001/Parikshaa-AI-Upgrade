import { readPaper } from "./paper";

// The names, once the paper has been read.
let names: string[] | null = null;

/** Everyone who waits, in order. */
export async function waitingList(): Promise<string[]> {
  if (names === null) names = await readPaper();
  return names;
}

/** Puts a name at the end, and says which place it has. */
export async function join(name: string): Promise<number> {
  const list = await waitingList();
  list.push(name);
  return list.length;
}
