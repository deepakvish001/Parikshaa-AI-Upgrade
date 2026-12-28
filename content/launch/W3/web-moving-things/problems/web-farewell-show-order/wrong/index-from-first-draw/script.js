const show = document.querySelector("#show");
const guest = document.querySelector("#guest");
const rowTemplate = document.querySelector("#act-row");

acts.forEach((act, index) => {
  const row = rowTemplate.content.cloneNode(true).firstElementChild;
  act.row = row;
  row.querySelector(".what").textContent = act.title;
  row.querySelector(".mins").textContent = `${act.minutes} min`;
  row.querySelector(".up").setAttribute("aria-label", `Move up: ${act.title}`);
  row.querySelector(".down").setAttribute("aria-label", `Move down: ${act.title}`);
  row.querySelector(".up").addEventListener("click", () => move(index, index - 1, ".up"));
  row.querySelector(".down").addEventListener("click", () => move(index, index + 1, ".down"));
});

function draw() {
  let start = START;
  acts.forEach((act, index) => {
    act.row.querySelector(".time").textContent = clock(start);
    act.row.querySelector(".up").disabled = index === 0;
    act.row.querySelector(".down").disabled = index === acts.length - 1;
    if (start <= GUEST && GUEST < start + act.minutes) guest.textContent = act.title;
    start += act.minutes;
    show.append(act.row);
  });
}

function move(from, to, button) {
  const [act] = acts.splice(from, 1);
  acts.splice(to, 0, act);
  draw();
  const same = act.row.querySelector(button);
  (same.disabled ? act.row.querySelector("button:enabled") : same).focus();
}

draw();
