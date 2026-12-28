import { engrave } from "./cups";
import type { Cup } from "./cups";

/** What stands on one cup's plate. */
export function plateText(plate: string | null): string {
  const name = plate!;
  if (name === "") return "Leave it blank";
  return name === null ? "Still to ask" : engrave(name);
}

/** The line above the cups: how many are still to ask, and which. */
export function stillToAsk(cups: Cup[]): string {
  const games = cups.filter((cup) => cup.plate === null).map((cup) => cup.game);
  if (games.length === 0) return "Nothing left to ask";
  return `${games.length} still to ask: ${games.join(", ")}`;
}

/** The answer to keep, from the field and the tick box of one cup. */
export function answerFrom(typed: string, blank: boolean): string | null {
  if (blank) return "";
  const name = typed.trim();
  return name === "" ? null : name;
}
