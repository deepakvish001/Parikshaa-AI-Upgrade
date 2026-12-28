import { shelves } from "./cups";
import type { Cup } from "./cups";
import { answerFrom, plateText, stillToAsk } from "./plates";

const shelf = document.querySelector<HTMLSelectElement>("#shelf")!;
const toAsk = document.querySelector<HTMLParagraphElement>("#to-ask")!;
const list = document.querySelector<HTMLUListElement>("#cups")!;

function cupCard(cup: Cup, changed: () => void): HTMLLIElement {
  const card = document.createElement("li");
  card.innerHTML = `
    <h2></h2>
    <p class="plate"></p>
    <label class="name"><span></span><input type="text" autocomplete="off"></label>
    <label class="blank"><input type="checkbox"><span></span></label>`;
  const plate = card.querySelector<HTMLParagraphElement>(".plate")!;
  const name = card.querySelector<HTMLInputElement>(".name input")!;
  const blank = card.querySelector<HTMLInputElement>(".blank input")!;
  card.querySelector("h2")!.textContent = `${cup.game} cup`;
  card.querySelector(".name span")!.textContent = `Name for ${cup.game}`;
  card.querySelector(".blank span")!.textContent = `Leave ${cup.game} blank`;
  plate.textContent = plateText(cup.plate);
  name.value = cup.plate ?? "";
  blank.checked = cup.plate === "";

  card.addEventListener("input", () => {
    cup.plate = answerFrom(name.value, blank.checked);
    plate.textContent = plateText(cup.plate);
    changed();
  });
  return card;
}

function show(): void {
  const cups = shelves[shelf.value] ?? [];
  const count = () => { toAsk.textContent = stillToAsk(cups); };
  list.replaceChildren(...cups.map((cup) => cupCard(cup, count)));
  count();
}

shelf.addEventListener("change", show);
show();
