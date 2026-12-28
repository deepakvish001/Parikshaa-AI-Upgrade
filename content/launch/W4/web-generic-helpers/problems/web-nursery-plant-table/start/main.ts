import { plants, supplies } from "./data";
import type { Order, Plant, Price, Supply } from "./data";
import { sortBy } from "./sort";

const money = (price: Price): string => (price === null ? "Sold out" : price === 0 ? "Free" : `₹${price}`);
const plantCells = (plant: Plant): string[] => [plant.name, `${plant.height} cm`, money(plant.price)];
const supplyCells = (supply: Supply): string[] => [supply.item, `${supply.kilos} kg`, money(supply.cost)];

function fill(table: HTMLElement, lines: string[][]): void {
  const rows = lines.map((cells) => {
    const row = document.createElement("tr");
    for (const text of cells) row.insertCell().textContent = text;
    return row;
  });
  table.querySelector("tbody")!.replaceChildren(...rows);
}

/** One function for each heading: it gives the lines of the table in that order. */
function headings(table: HTMLElement, sorted: ((order: Order) => string[][])[]): void {
  const heads = table.querySelectorAll("th");
  heads.forEach((head, column) => {
    head.querySelector("button")!.addEventListener("click", () => {
      const order: Order = head.getAttribute("aria-sort") === "ascending" ? "down" : "up";
      heads.forEach((other) => other.removeAttribute("aria-sort"));
      head.setAttribute("aria-sort", order === "up" ? "ascending" : "descending");
      fill(table, sorted[column](order));
    });
  });
}

const plantTable = document.getElementById("plants")!;
fill(plantTable, plants.map(plantCells));
headings(plantTable, [
  (order) => sortBy(plants, "name", order).map(plantCells),
  (order) => sortBy(plants, "height", order).map(plantCells),
  (order) => sortBy(plants, "price", order).map(plantCells),
]);

const supplyTable = document.getElementById("supplies")!;
fill(supplyTable, supplies.map(supplyCells));
headings(supplyTable, [
  (order) => sortBy(supplies, "item", order).map(supplyCells),
  (order) => sortBy(supplies, "kilos", order).map(supplyCells),
  (order) => sortBy(supplies, "cost", order).map(supplyCells),
]);
