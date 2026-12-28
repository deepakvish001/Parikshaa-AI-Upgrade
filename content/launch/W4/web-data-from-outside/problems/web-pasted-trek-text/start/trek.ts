/** A trek. All three fields are always there. `seats` is how many are left. */
export interface Trek {
  place: string;
  km: number;
  seats: number;
}

/** What came of a text: the trek, or the reason why there is none. */
export type Reading = { ok: true; trek: Trek } | { ok: false; reason: string };

function line(text: string, className = ""): HTMLElement {
  const p = document.createElement("p");
  p.textContent = text;
  p.className = className;
  return p;
}

/** The card of one trek. */
export function trekCard(trek: Trek): HTMLElement {
  const card = document.createElement("article");
  const place = document.createElement("h2");
  place.textContent = trek.place;
  card.append(
    place,
    line(`To the top: ${trek.km} km`),
    line(`There and back: ${trek.km + trek.km} km`),
    line(`Seats left: ${trek.seats}`, "seats"),
  );
  return card;
}
