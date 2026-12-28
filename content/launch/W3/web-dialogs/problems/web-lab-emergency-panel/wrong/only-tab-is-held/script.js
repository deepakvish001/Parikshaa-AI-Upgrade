const guard = document.querySelector("#guard");
const benches = document.querySelector("#benches");
const panel = document.querySelector("#panel");
const where = document.querySelector("#where");
const closeButton = document.querySelector("#close");

/** The round of the Tab key, in its order. */
const round = [...panel.querySelectorAll("input, button"), guard];

let openedBy = null;

function open(button) {
  openedBy = button;
  where.textContent = button.dataset.bench;
  panel.hidden = false;
  round[0].focus();
}

function close() {
  panel.hidden = true;
  openedBy.focus();
}

benches.addEventListener("click", (event) => {
  const button = event.target.closest(".spill");
  if (button !== null) open(button);
});

closeButton.addEventListener("click", close);

// On the document, because the focus may also be on the guard button, outside the panel.
document.addEventListener("keydown", (event) => {
  if (panel.hidden) return;
  if (event.key === "Escape") close();
  if (event.key === "Tab") {
    event.preventDefault();
    const step = event.shiftKey ? -1 : 1;
    const at = round.indexOf(document.activeElement);
    round[(at + step + round.length) % round.length].focus();
  }
});
