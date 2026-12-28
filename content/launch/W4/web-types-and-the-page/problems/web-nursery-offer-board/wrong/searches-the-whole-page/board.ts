/** The text of one part of a card, or "" when the card has no such part. */
function textOf(card: Element, selector: string): string {
  const part = document.querySelector(selector);
  return part === null ? "" : part.textContent;
}

/** The line on the board for one plant card. */
export function boardLine(card: Element): string {
  const old = textOf(card, ".old");
  const offer = textOf(card, ".offer");
  let line = `${card.querySelector(".name")?.textContent ?? ""} ${card.querySelector(".price")?.textContent ?? ""}`;
  if (old !== "") line += `, was ${old}`;
  if (offer !== "") line += ` (${offer})`;
  return line;
}
