import { stationRoad, templeLane } from "./book";
import { where } from "./door";

const street = document.querySelector<HTMLSelectElement>("#street")!;
const list = document.querySelector<HTMLUListElement>("#doors")!;

function line(className: string, text: string): HTMLElement {
  const element = document.createElement("p");
  element.className = className;
  element.textContent = text;
  return element;
}

function show(): void {
  const doors = street.value === "temple" ? templeLane : stationRoad;
  const letters = doors.map((door) => {
    const letter = document.createElement("li");
    letter.className = "door";
    letter.append(line("name", door.name), line("where", where(door)), line("house", door.house));
    return letter;
  });
  list.replaceChildren(...letters);
}

street.addEventListener("change", show);
show();
