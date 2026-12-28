import { floors, keyHolders, residents, tenzin } from "./data";
import type { Resident } from "./data";
import { after } from "./after";

let water = residents[0];
let sweep = floors[0];
let bell = tenzin;

function person(one: Resident | undefined): string {
  return one === undefined ? "Nobody on this list" : `${one.name}, room ${one.room}`;
}

function floor(one: number | undefined): string {
  if (one === undefined) return "No floor on this list";
  return one === 0 ? "Ground floor" : `Floor ${one}`;
}

function write(id: string, text: string): void {
  document.getElementById(id)!.textContent = text;
}

function show(): void {
  write("water-now", person(water));
  write("water-next", person(after(residents, water)));
  write("sweep-now", floor(sweep));
  write("sweep-next", floor(after(floors, sweep)));
  write("bell-now", person(bell));
  write("bell-next", person(after(residents, bell)));
  write("key-next", person(after(keyHolders, residents[0])));
}

function onDone(id: string, move: () => void): void {
  document.getElementById(id)!.addEventListener("click", () => {
    move();
    show();
  });
}

onDone("water-done", () => { water = after(residents, water) ?? water; });
onDone("sweep-done", () => { sweep = after(floors, sweep) ?? sweep; });
onDone("bell-done", () => { bell = after(residents, bell) ?? bell; });
show();
