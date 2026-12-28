const slots = document.querySelectorAll(".slot");
const chip = document.querySelector("#chip");
const drop = document.querySelector("#drop");
const summary = document.querySelector("#summary");

// The card of my duty, or null. Everything on the page follows from this.
let mine = null;

function draw() {
  for (const slot of slots) {
    const isMine = slot === mine;
    slot.setAttribute("aria-pressed", String(isMine));
    if (isMine) {
      slot.dataset.needs = Number(slot.dataset.needs) - 1;
      slot.querySelector(".need").textContent = slot.dataset.needs === "0" ? "Full" : `Needs ${slot.dataset.needs}`;
    }
  }

  drop.hidden = mine === null;
  if (mine === null) {
    chip.textContent = "No duty yet";
    summary.textContent = "Pick a duty to get your badge";
  } else {
    const { place, time } = mine.dataset;
    chip.textContent = `${place}, ${time}`;
    summary.textContent = `On duty at: ${place}, from ${time}`;
  }
}

function choose(slot) {
  mine = slot;
  draw();
}

for (const slot of slots) {
  slot.addEventListener("click", () => choose(slot === mine ? null : slot));
}
drop.addEventListener("click", () => choose(null));
