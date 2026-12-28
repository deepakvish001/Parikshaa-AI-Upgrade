import type { Stall } from "./stalls";

/** One tile of the page. `book` takes a seat and draws the tiles again. */
export function tile(stall: Stall, book: () => void): HTMLLIElement {
  const item = document.createElement("li");
  item.className = "tile";

  const picture = document.createElement("img");
  picture.src = stall.picture;

  const name = document.createElement("button");
  name.href = stall.place;
  name.textContent = stall.name;

  const seats = document.createElement("p");
  seats.textContent = stall.left;

  item.append(picture, name, seats);
  return item;
}
