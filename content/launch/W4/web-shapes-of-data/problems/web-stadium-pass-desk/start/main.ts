// Hangs the four passes on the page. You need not change this file.
import { back, front, join } from "./passes";
import { saturday, sunday } from "./people";

const match = document.querySelector<HTMLSelectElement>("#match")!;

function card(look: string, kind: string, frontWords: string, backWords: string): HTMLElement {
  const item = document.createElement("li");
  item.className = look;
  const title = document.createElement("h2");
  title.textContent = kind;
  const first = document.createElement("p");
  first.className = "front";
  first.textContent = frontWords;
  const second = document.createElement("p");
  second.className = "back";
  second.textContent = backWords;
  item.append(title, first, second);
  return item;
}

function show(): void {
  const { visitor, staff, press, two } = match.value === "sunday" ? sunday : saturday;
  const both = join(two.staff, two.press);

  // The same function writes the front of all four.
  document.querySelector("#passes")!.replaceChildren(
    card("visitor", "Visitor", front(visitor), "Seat as on the ticket"),
    card("staff", "Staff", front(staff), `Duty: ${staff.duty}`),
    card("press", "Press", front(press), `Paper: ${press.paper}`),
    card("both", "Staff and press", front(both), back(both)),
  );
}

match.addEventListener("change", show);
show();
