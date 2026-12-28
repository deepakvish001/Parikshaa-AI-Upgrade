/** The line on the board for one plant card. */
export function boardLine(card: Element): string {
  const name = card.querySelector(".name").textContent;
  const price = card.querySelector(".price").textContent;
  const old = card.querySelector(".old").textContent;
  const offer = card.querySelector(".offer").textContent;
  return `${name} ${price}, was ${old} (${offer})`;
}
