import { amount, readable } from "./amount";
import { first, ground, terrace } from "./register";

const WATER = 50;

const floor = document.querySelector<HTMLSelectElement>("#floor")!;
const rooms = document.querySelector<HTMLTableSectionElement>("#rooms")!;
const totalBox = document.querySelector<HTMLTableCellElement>("#total")!;

/** One row: the room, its entry as the register has it, and what it pays. */
function row(room: string, entry: unknown, pay: string): HTMLTableRowElement {
  const line = document.createElement("tr");
  const head = document.createElement("th");
  const code = document.createElement("code");
  head.scope = "row";
  head.textContent = room;
  code.textContent = typeof entry === "string" ? `"${entry}"` : String(entry);
  line.append(head);
  line.insertCell().append(code);
  line.insertCell().textContent = pay;
  return line;
}

function show(entries: [string, any][]): void {
  let total = 0;
  const lines: HTMLTableRowElement[] = [];
  for (const [room, entry] of entries) {
    if (readable(entry)) {
      const pay = amount(entry) + WATER;
      total += pay;
      lines.push(row(room, entry, `₹${pay}`));
    } else {
      const line = row(room, entry, "cannot be read");
      line.className = "unread";
      lines.push(line);
    }
  }
  rooms.replaceChildren(...lines);
  totalBox.textContent = `₹${total}`;
}

function choose(): void {
  if (floor.value === "first") show(first);
  else if (floor.value === "terrace") show(terrace);
  else show(ground);
}

floor.addEventListener("change", choose);
choose();
