// Puts the weights on the page. You need not change this file.
import { heavy, isFull, total } from "./weigh";

const house = document.querySelector<HTMLSelectElement>("#house")!;
const pile = document.querySelector<HTMLUListElement>("#bags")!;

function put(id: string, text: string): void {
  document.querySelector(id)!.textContent = text;
}

function show(): void {
  // Each pick-up in the list carries the weights of its bags, such as 12,9,8.
  const bags = house.value === "none" ? [] : house.value.split(",").map(Number);

  const kilos: number = total(bags);
  const twoPeople: number = heavy(bags);
  const full: boolean = isFull(kilos);

  pile.replaceChildren(...bags.map((bag) => {
    const row = document.createElement("li");
    row.textContent = `${bag} kg`;
    row.style.setProperty("--kilos", String(bag));
    return row;
  }));
  put("#total", `${kilos} kg`);
  put("#heavy", String(twoPeople));
  put("#pay", `₹${kilos * 14}`);
  put("#cart", full ? "The cart is full" : "Room for more");
  document.querySelector("#cart")!.classList.toggle("full", full);
}

house.addEventListener("change", show);
show();
