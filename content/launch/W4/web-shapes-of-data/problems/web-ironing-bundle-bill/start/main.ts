import { dearestFirst, express, total, type Piece } from "./bundle";
import { bedi, kurian } from "./bundles";

const customer = document.querySelector<HTMLSelectElement>("#customer")!;
const evening = document.querySelector<HTMLInputElement>("#evening")!;
const broughtList = document.querySelector<HTMLUListElement>("#brought")!;
const billList = document.querySelector<HTMLUListElement>("#bill")!;
const totalText = document.querySelector<HTMLElement>("#total")!;

function row(piece: Piece): HTMLElement {
  const item = document.createElement("li");
  const name = document.createElement("span");
  const rate = document.createElement("span");
  name.textContent = `${piece.name} × ${piece.count}`;
  rate.textContent = ` at ₹${piece.rate}`;
  item.append(name, rate);
  return item;
}

function show(): void {
  const brought = customer.value === "kurian" ? kurian : bedi;
  const charged = evening.checked ? express(brought) : brought;
  const bill = dearestFirst(charged);
  billList.replaceChildren(...bill.map(row));
  totalText.textContent = `₹${total(bill)}`;
  // The bundle is drawn last: if the bill has changed it, you see it here.
  broughtList.replaceChildren(...brought.map(row));
}

customer.addEventListener("change", show);
evening.addEventListener("change", show);
show();
