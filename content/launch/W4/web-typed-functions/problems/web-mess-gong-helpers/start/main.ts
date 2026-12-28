import { makeGong, type Leave } from "./gong";

let lines: string[] = [];

/** Notes what a helper did, and gives the number of notes so far. */
const note = (text: string): number => lines.push(text);

/** Opens the store for a meal. Gives false when it stays shut. */
function openStore(meal: string): boolean {
  const open = meal !== "Dinner";
  note(open ? "John opens the store" : "John keeps the store shut");
  return open;
}

const gong = makeGong();

// Each helper gives something back: a number, or true or false. The gong has no use for it.
gong.add((meal) => note(`Meena writes ${meal} on the board`));

const farhanLeaves: Leave = gong.add((meal) => {
  farhanLeaves(); // he helps only once, and goes while the gong still rings
  return note(`Farhan brings curd for ${meal} and goes home`);
});

gong.add((meal) => openStore(meal));

const kiranLeaves: Leave = gong.add(() => note("Kiran puts out the plates"));

let gurpreetCalled = false;
gong.add((meal) => {
  if (meal === "Lunch" && !gurpreetCalled) {
    gurpreetCalled = true;
    gong.add(() => note("Gurpreet carries the rice"));
  }
  return note("Lata fills the water jugs");
});

const guestGong = makeGong(); // nobody listens here

function show(told: number): void {
  document.querySelector("#told")!.textContent = `Helpers told: ${told}`;
  const rows = lines.map((text) => {
    const row = document.createElement("li");
    row.textContent = text;
    return row;
  });
  document.querySelector("#heard")!.replaceChildren(...rows);
}

document.querySelectorAll<HTMLButtonElement>("[data-meal]").forEach((button) => {
  button.addEventListener("click", () => {
    lines = [];
    show(gong.ring(button.dataset.meal ?? ""));
  });
});

document.querySelector("#guest")!.addEventListener("click", () => {
  lines = [];
  show(guestGong.ring("Lunch"));
});

document.querySelector("#kiran")!.addEventListener("click", () => kiranLeaves());
