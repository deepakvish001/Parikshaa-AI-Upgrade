// Puts the round on the page. You need not change this file.
import { label, villages } from "./label";
import { monday, thursday, sunday } from "./places";

const day = document.querySelector<HTMLSelectElement>("#day")!;

function card(title: string, address: string, landmark: string): HTMLElement {
  const item = document.createElement("li");
  const name = document.createElement("h3");
  name.textContent = title;
  const words = document.createElement("p");
  words.className = "label";
  words.textContent = address;
  item.append(name, words);
  if (landmark !== "") {
    const hint = document.createElement("p");
    hint.className = "landmark";
    hint.textContent = landmark;
    item.append(hint);
  }
  return item;
}

function fill(id: string, cards: HTMLElement[]): void {
  const rest = document.createElement("li");
  rest.className = "rest";
  rest.textContent = "The van rests today";
  document.querySelector(id)!.replaceChildren(...(cards.length > 0 ? cards : [rest]));
}

function show(): void {
  const round = day.value === "monday" ? monday : day.value === "thursday" ? thursday : sunday;
  fill("#farms", round.farms.map((farm) => card(farm.farmer, label(farm), "")));
  fill("#shops", round.shops.map((shop) => card(shop.title, label(shop), shop.place.landmark)));

  // Farms and shops together, in one list.
  const count = villages([...round.farms, ...round.shops]);
  document.querySelector("#villages")!.textContent = `Villages on this round: ${count}`;
}

day.addEventListener("change", show);
show();
