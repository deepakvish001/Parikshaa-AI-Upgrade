import { bestOffer } from "./bill";
import { boards } from "./offers";

const juice = document.querySelector<HTMLSelectElement>("#juice")!;
const glasses = document.querySelector<HTMLInputElement>("#glasses")!;
const day = document.querySelector<HTMLSelectElement>("#day")!;
const noon = document.querySelector<HTMLInputElement>("#noon")!;

function show(): void {
  const offers = boards[day.value];
  const rows = offers.map((offer) => {
    const row = document.createElement("li");
    row.textContent = offer.name;
    return row;
  });
  document.querySelector("#offers")!.replaceChildren(...rows);
  document.querySelector<HTMLElement>("#none")!.hidden = offers.length > 0;

  const choice = bestOffer(offers, Number(juice.value), Number(glasses.value), noon.checked);
  document.querySelector("#offer")!.textContent = choice.name;
  document.querySelector("#pay")!.textContent = `₹${choice.pay}`;
}

const order = document.querySelector<HTMLFormElement>("#order")!;
order.addEventListener("input", show);
order.addEventListener("submit", (event) => event.preventDefault());
show();
