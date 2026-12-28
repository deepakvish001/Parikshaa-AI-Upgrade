export interface Reading {
  kg: number;
  /** True while the load still swings. */
  moving: boolean;
}

// What the scale shows, one step after another, for each trolley. The last step is steady.
const trolleys = [[3200, 6100, 5860], [4700, 9120, 9120], [2500, 8400, 8250]];
const listeners = new Set<() => void>();
let kg = 40; // Dust and bits of cane from yesterday.
let moving = false;
let trolley = -1;
let step = 0;

/** What the scale shows now. Each call gives a new object. */
export function read(): Reading {
  return { kg, moving };
}

/** Runs `listener` after each change of the scale. Gives back a function that ends this. */
export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  draw();
  return () => {
    listeners.delete(listener);
    draw();
  };
}

/** The scale sets itself to zero as the page opens. */
export function clearDust() {
  if (trolley < 0) show(0, false);
}

function show(newKg: number, newMoving: boolean) {
  kg = newKg;
  moving = newMoving;
  draw();
  for (const listener of [...listeners]) listener();
}

const button = (id: string) => document.querySelector<HTMLButtonElement>(id)!;
const loaded = () => trolley >= 0 && kg > 0;

function draw() {
  document.querySelector("#listeners")!.textContent = `Listeners: ${listeners.size}`;
  document.querySelector("#trolley")!.classList.toggle("gone", !loaded());
  button("#on").disabled = loaded();
  button("#settle").disabled = !moving;
  button("#off").disabled = !loaded();
}

button("#on").addEventListener("click", () => {
  trolley = (trolley + 1) % trolleys.length;
  step = 0;
  show(trolleys[trolley][step], true);
});
button("#settle").addEventListener("click", () => {
  step += 1;
  show(trolleys[trolley][step], step < trolleys[trolley].length - 1);
});
button("#off").addEventListener("click", () => show(0, false));
draw();
