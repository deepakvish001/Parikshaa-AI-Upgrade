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
  up.addEventListener("click", () => move(row, ".up"));
  down.addEventListener("click", () => move(row, ".down"));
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

function move(row, button) {
  if (button === ".up") row.previousElementSibling.before(row);
  else row.nextElementSibling.after(row);
  for (const li of show.children) {
    li.querySelector(".up").disabled = li === show.firstElementChild;
    li.querySelector(".down").disabled = li === show.lastElementChild;
  }
  const same = row.querySelector(button);
  (same.disabled ? row.querySelector("button:enabled") : same).focus();
}

draw();
