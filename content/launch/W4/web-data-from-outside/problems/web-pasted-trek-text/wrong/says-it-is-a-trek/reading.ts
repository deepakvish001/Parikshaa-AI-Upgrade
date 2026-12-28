import { trekCard, type Reading, type Trek } from "./trek";

/** Reads a pasted text: the trek in it, or the reason why there is none. */
export function readTrek(text: string): Reading {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { ok: false, reason: "This is not JSON." };
  }
  if (typeof data !== "object" || data === null) return { ok: false, reason: "This is JSON, but not a trek." };
  return { ok: true, trek: data as Trek };
}

/** Puts a reading on the page: a card, or a reason. */
export function showReading(reading: Reading, card: HTMLElement, reason: HTMLElement): void {
  if (reading.ok) {
    card.replaceChildren(trekCard(reading.trek));
    reason.textContent = "";
  } else {
    card.replaceChildren();
    reason.textContent = reading.reason;
  }
}
