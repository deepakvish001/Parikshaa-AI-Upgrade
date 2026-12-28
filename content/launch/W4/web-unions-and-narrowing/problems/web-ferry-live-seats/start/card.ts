/** What the card on the page shows. */
export interface Card {
  tone: "wait" | "bad" | "good";
  message: string;
  rows: string[];
}

export function draw(card: Card): void {
  document.querySelector<HTMLElement>("#card")!.className = card.tone;
  document.querySelector<HTMLElement>("#message")!.textContent = card.message;
  document.querySelector<HTMLElement>("#ferries")!.replaceChildren(
    ...card.rows.map((text) => {
      const row = document.createElement("li");
      row.textContent = text;
      return row;
    }),
  );
}
