import { lists, type Job, type ListId } from "./jobs";

export type Lists = Record<ListId, Job[]>;
/** One phone and where it stands. `place` counts from 0. */
export type Spot = { id: number; list: ListId; place: number };

export function spotOf(board: Lists, id: number): Spot {
  const list = lists.find((l) => board[l.id].some((job) => job.id === id))!.id;
  return { id, list, place: board[list].findIndex((job) => job.id === id) };
}

/** The board with this one phone moved to the spot, all others in their order. */
export function putAt(board: Lists, { id, list, place }: Spot): Lists {
  const from = spotOf(board, id);
  const job = board[from.list][from.place]!;
  const without = { ...board, [from.list]: board[from.list].filter((other) => other !== job) };
  return { ...without, [list]: [...without[list].slice(0, place), job, ...without[list].slice(place)] };
}

/** The nearest other list with room, to the right (1) or to the left (-1). */
export function listBeside(board: Lists, from: ListId, step: 1 | -1): ListId | undefined {
  const at = lists.findIndex((l) => l.id === from);
  const onThatSide = step === 1 ? lists.slice(at + 1) : lists.slice(0, at).reverse();
  return onThatSide.find((l) => l.limit === null || board[l.id].length < l.limit)?.id;
}

/** Where an arrow takes the phone, or nothing if it cannot go there. Room is counted on the saved board. */
export function arrow(saved: Lists, board: Lists, { id, list, place }: Spot, key: string): Spot | undefined {
  if (key === "ArrowUp" && place > 0) return { id, list, place: place - 1 };
  if (key === "ArrowDown" && place < board[list].length - 1) return { id, list, place: place + 1 };
  if (key === "ArrowLeft" || key === "ArrowRight") {
    const next = listBeside(saved, list, key === "ArrowRight" ? 1 : -1);
    if (next !== undefined) return { id, list: next, place: Math.min(place, board[next].length) };
  }
  return undefined;
}

export function tell(board: Lists, id: number): string {
  const { list, place } = spotOf(board, id);
  const title = lists.find((l) => l.id === list)!.title;
  return `${board[list][place]!.owner}'s phone: ${title}, place ${place + 1} of ${board[list].length}`;
}
