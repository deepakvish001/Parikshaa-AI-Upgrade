import { trekCard, type Reading, type Trek } from "./trek";

/** Looks at a value of any shape and says whether it is a trek. */
function isTrek(value: unknown): value is Trek {
  return (
    typeof value === "object" &&
    value !== null &&
    "place" in value &&
    typeof value.place === "string" &&
    "km" in value &&
    typeof value.km === "number" &&
    "seats" in value &&
    typeof value.seats === "number" &&
    value.seats > 0
  );
}

/** Reads a pasted text: the trek in it, or the reason why there is none. */
export function readTrek(text: string): Reading {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { ok: false, reason: "This is not JSON." };
  }
  if (!isTrek(data)) return { ok: false, reason: "This is JSON, but not a trek." };
  return { ok: true, trek: data };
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
