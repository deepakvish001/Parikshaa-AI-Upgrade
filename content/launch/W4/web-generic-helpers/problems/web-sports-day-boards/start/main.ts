import { raiders, stalls } from "./data";
import { leaders } from "./leaders";

const places = document.querySelector<HTMLSelectElement>("#places")!;

function fill(id: string, lines: string[]): void {
  const rows = lines.map((text) => {
    const row = document.createElement("li");
    row.textContent = text;
    return row;
  });
  document.getElementById(id)!.replaceChildren(...rows);
}

function show(): void {
  const count = Number(places.value);
  const topRaiders = leaders(raiders, (raider) => raider.points, count);
  const topStalls = leaders(stalls, (stall) => stall.plates * stall.price, count);

  fill("raids", topRaiders.map((raider) => `${raider.name}, ${raider.points} points`));
  fill("stalls", topStalls.map((stall) => `${stall.title}, ₹${stall.plates * stall.price}`));
  document.getElementById("entry")!.textContent = raiders.map((raider) => raider.name).join(", ");
}

places.addEventListener("change", show);
show();
