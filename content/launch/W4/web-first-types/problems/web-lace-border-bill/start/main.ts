// Puts the bill on the page. You need not change this file.
import { cost, line } from "./bill";

const lace = document.querySelector<HTMLSelectElement>("#lace")!;
const metres = document.querySelector<HTMLSelectElement>("#metres")!;
const stitching = 60;

function put(id: string, text: string): void {
  document.querySelector(id)!.textContent = text;
}

function show(): void {
  // Each lace in the list carries its price for a metre as its value.
  const rate = Number(lace.value);
  const name = lace.selectedOptions[0]!.text;
  const long = Number(metres.value);
  const price = cost(long, rate);
  const total: number = price + stitching;

  document.querySelector<HTMLElement>("#bill")!.dataset.lace = name;
  put("#what", line(name, long));
  put("#rate", `₹${rate} a metre`);
  put("#lace-cost", `₹${price}`);
  put("#stitching", `₹${stitching}`);
  put("#total", `₹${total}`);
}

lace.addEventListener("change", show);
metres.addEventListener("change", show);
show();
