const show = document.querySelector("#show");
const guest = document.querySelector("#guest");
const rowTemplate = document.querySelector("#act-row");

function makeRow(act, index, start) {
  const row = rowTemplate.content.cloneNode(true).firstElementChild;
  const up = row.querySelector(".up");
  const down = row.querySelector(".down");
  row.querySelector(".time").textContent = clock(start);
  row.querySelector(".what").textContent = act.title;
  row.querySelector(".mins").textContent = `${act.minutes} min`;
  up.setAttribute("aria-label", `Move up: ${act.title}`);
  down.setAttribute("aria-label", `Move down: ${act.title}`);
  up.disabled = index === 0;
  down.disabled = index === acts.length - 1;
  up.addEventListener("click", () => move(index, index - 1, ".up"));
  down.addEventListener("click", () => move(index, index + 1, ".down"));
  return row;
}

function draw() {
  let start = START;
  const rows = acts.map((act, index) => {
    const end = start + act.minutes;
    const row = makeRow(act, index, start);
    if (start <= GUEST && GUEST < end) guest.textContent = act.title;
    start = end;
    return row;
  });
  show.replaceChildren(...rows);
}

function move(from, to, button) {
  const [act] = acts.splice(from, 1);
  acts.splice(to, 0, act);
  draw();
  // The old buttons are gone. At an end of the list one of the new two is disabled.
  const row = show.children[from];
  const same = row.querySelector(button);
  (same.disabled ? row.querySelector("button:enabled") : same).focus();
}

draw();
