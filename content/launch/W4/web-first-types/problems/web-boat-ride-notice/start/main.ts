// Puts the notice on the page. You need not change or understand this file.
import { bagPrice, place, ridePrice, ridesOn } from "./notice";

const people = document.querySelector<HTMLSelectElement>("#people")!;
const bags = document.querySelector<HTMLInputElement>("#bags")!;

function put(id: string, text: string): void {
  document.querySelector(id)!.textContent = text;
}

function showPrice(): void {
  const each = bags.checked ? ridePrice + bagPrice : ridePrice;
  put("#total", `₹${each * Number(people.value)}`);
}

put("#place", place);
put("#ride-price", `₹${ridePrice}`);
put("#bag-price", `₹${bagPrice}`);
put("#status", ridesOn ? "Rides are on" : "No rides today");
document.querySelector("#board")!.classList.toggle("closed", !ridesOn);

people.addEventListener("change", showPrice);
bags.addEventListener("change", showPrice);
showPrice();
