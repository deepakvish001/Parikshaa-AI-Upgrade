import type { Stall } from "./stalls";

function seatText(left: number): string {
  if (left === 0) return "Full";
  return left === 1 ? "1 seat left" : `${left} seats left`;
}

/** One tile of the page. `book` takes a seat and draws the tiles again. */
export function tile(stall: Stall, book: () => void): HTMLLIElement {
  const item = document.createElement("li");
  item.className = "tile";

  const picture = document.createElement("img");
  picture.src = stall.picture;
  picture.alt = stall.pictureText;

  const name = document.createElement("button");
  name.addEventListener("click", () => {
    location.hash = stall.place;
  });
  name.textContent = stall.name;

  const seats = document.createElement("p");
  seats.textContent = seatText(stall.left);

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Book a seat";
  button.disabled = stall.left === 0;
  button.addEventListener("click", book);

  item.append(picture, name, seats, button);
  return item;
}
