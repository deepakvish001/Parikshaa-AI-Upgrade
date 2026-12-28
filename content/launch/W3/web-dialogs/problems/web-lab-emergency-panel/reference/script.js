const guard = document.querySelector("#guard");
const benches = document.querySelector("#benches");
const panel = document.querySelector("#panel");
const where = document.querySelector("#where");
const closeButton = document.querySelector("#close");

/** All that must be out of reach while the panel is open: everything but the panel and #help. */
const behind = document.querySelectorAll("main, footer, .top > :not(#help)");

/** The round of the Tab key, in its order. */
const round = [...panel.querySelectorAll("input, button"), guard];

let openedBy = null;

function open(button) {
  openedBy = button;
  where.textContent = button.dataset.bench;
  panel.hidden = false;
  for (const part of behind) part.inert = true;
  round[0].focus();
}

function close() {
  panel.hidden = true;
  // First the page is free again: a button that is out of reach cannot take the focus.
  for (const part of behind) part.inert = false;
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
