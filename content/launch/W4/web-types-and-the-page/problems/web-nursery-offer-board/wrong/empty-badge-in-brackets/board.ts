export function boardLine(card: Element): string {
  const name = card.querySelector(".name")?.textContent ?? "";
  const price = card.querySelector(".price")?.textContent ?? "";
  const old = card.querySelector(".old");
  const offer = card.querySelector(".offer");
  let line = `${name} ${price}`;
  if (old !== null) line += `, was ${old.textContent}`;
  if (offer !== null) line += ` (${offer.textContent})`;
  return line;
}
