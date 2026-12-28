import { engrave } from "./cups";
import type { Cup } from "./cups";

/** What stands on one cup's plate. */
export function plateText(plate: string | null): string {
  // Not every plate has a name.
  return engrave(plate);
}

/** The line above the cups: how many are still to ask, and which. */
export function stillToAsk(cups: Cup[]): string {
  const games = cups.map((cup) => cup.game);
  return `${games.length} still to ask: ${games.join(", ")}`;
}

/** The answer to keep, from the field and the tick box of one cup. */
export function answerFrom(typed: string, blank: boolean): string | null {
  return typed;
}
