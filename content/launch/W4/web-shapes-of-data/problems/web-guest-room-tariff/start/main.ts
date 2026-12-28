import { details, total } from "./room";
import { gardenSide, mainHouse } from "./rooms";

const house = document.querySelector<HTMLSelectElement>("#house")!;
const nights = document.querySelector<HTMLSelectElement>("#nights")!;
const list = document.querySelector<HTMLUListElement>("#rooms")!;

/** One line of a card. */
function part(tag: string, className: string, text: string): HTMLElement {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function show(): void {
  const rooms = house.value === "garden" ? gardenSide : mainHouse;
  const stay = Number(nights.value);
  const cards = rooms.map((room) => {
    const card = part("li", "room", "");
    card.append(
      part("h2", "name", room.name),
      part("p", "details", details(room)),
      part("p", "rent", `₹${room.rent} a night`),
      part("p", "total", `₹${total(room, stay)} for ${stay} ${stay === 1 ? "night" : "nights"}`),
    );
    return card;
  });
  list.replaceChildren(...cards);
}

house.addEventListener("change", show);
nights.addEventListener("change", show);
show();
