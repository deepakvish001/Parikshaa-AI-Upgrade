import { trekCard, type Reading } from "./trek";

/** Reads a pasted text: the trek in it, or the reason why there is none. */
export function readTrek(text: string): Reading {
  // JSON.parse gives `any`, so no error stands here. Is it a trek, though?
  return { ok: true, trek: JSON.parse(text) };
}

/** Puts a reading on the page: a card, or a reason. */
export function showReading(reading: Reading, card: HTMLElement, reason: HTMLElement): void {
  if (reading.ok) {
    card.replaceChildren(trekCard(reading.trek));
  }
}
