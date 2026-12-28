import { gateList, heads, line } from "./gate";
import { evenings } from "./registers";

const evening = document.querySelector<HTMLSelectElement>("#evening")!;
const total = document.querySelector<HTMLParagraphElement>("#total")!;
const list = document.querySelector<HTMLUListElement>("#gate")!;

function show(): void {
  const { guests, families } = evenings[evening.value] ?? { guests: [], families: [] };
  const entries = gateList(guests, families);
  let people = 0;
  for (const entry of entries) people += heads(entry);
  total.textContent = `People to expect: ${people}`;
  list.replaceChildren(
    ...entries.map((entry) => {
      const row = document.createElement("li");
      row.textContent = line(entry);
      return row;
    }),
  );
}

evening.addEventListener("change", show);
show();
