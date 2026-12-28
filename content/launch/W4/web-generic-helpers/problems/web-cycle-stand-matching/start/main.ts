import { evenings } from "./data";
import { pairUp } from "./pairs";

const evening = document.querySelector<HTMLSelectElement>("#evening")!;

function fill(id: string, lines: string[]): void {
  const rows = (lines.length > 0 ? lines : ["Nobody came"]).map((text) => {
    const row = document.createElement("li");
    row.textContent = text;
    return row;
  });
  document.getElementById(id)!.replaceChildren(...rows);
}

function write(id: string, parts: string[]): void {
  document.getElementById(id)!.textContent = parts.join(", ") || "nothing";
}

function show(): void {
  const { tokens, cycles, slips, helmets } = evenings[evening.value];
  const rides = pairUp(tokens, cycles, (token, cycle) => token.colour === cycle.colour);
  const heads = pairUp(slips, helmets, (slip, helmet) => slip.size === helmet.size);

  fill("cycles", rides.map(({ left, right }) =>
    `Token ${left.no}, ${left.owner}: ${right ? `slot ${right.slot}` : "ask at the counter"}`));
  fill("helmets", heads.map(({ left, right }) =>
    `${left.rider}, size ${left.size}: ${right ? `peg ${right.peg}` : "ask at the counter"}`));

  const stillCycles = cycles.filter((cycle) => !rides.some((pair) => pair.right === cycle));
  const stillHelmets = helmets.filter((helmet) => !heads.some((pair) => pair.right === helmet));
  write("cycles-left", stillCycles.map((cycle) => `slot ${cycle.slot}`));
  write("helmets-left", stillHelmets.map((helmet) => `peg ${helmet.peg}`));
}

evening.addEventListener("change", show);
show();
