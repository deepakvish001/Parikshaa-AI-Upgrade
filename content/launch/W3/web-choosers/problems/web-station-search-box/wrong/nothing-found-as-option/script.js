const field = document.querySelector("#stop");
const list = document.querySelector("#stops");
const none = document.querySelector("#none");
const ticket = document.querySelector("#ticket");

/** The stops in the open list, and the place of the active one; -1 for none. */
let found = [];
let active = -1;

function option(stop) {
  const row = document.createElement("li");
  row.id = `stop-${stop.code}`;
  row.setAttribute("role", "option");
  const name = document.createElement("span");
  name.textContent = stop.name;
  const code = document.createElement("span");
  code.className = "code";
  code.textContent = stop.code;
  row.append(name, code);
  return row;
}

/** The keys and the pointer both come here, so there is only one active option. */
function setActive(at) {
  active = at;
  [...list.children].forEach((row, i) => row.setAttribute("aria-selected", String(i === at)));
  if (at === -1) field.removeAttribute("aria-activedescendant");
  else field.setAttribute("aria-activedescendant", list.children[at].id);
}

function show(stops) {
  found = stops;
  list.replaceChildren(...stops.map(option));
  list.hidden = stops.length === 0;
  field.setAttribute("aria-expanded", String(!list.hidden));
  setActive(-1);
}

function search() {
  const text = field.value.trim();
  show(findStops(text));
  if (text === "" || found.length > 0) return;
  const row = document.createElement("li");
  row.setAttribute("role", "option");
  row.setAttribute("aria-selected", "false");
  row.textContent = `No stop found for ${text}`;
  list.append(row);
  list.hidden = false;
  field.setAttribute("aria-expanded", "true");
}

function choose(stop) {
  field.value = stop.name;
  ticket.textContent = `Ticket to ${stop.name} (${stop.code})`;
  show([]);
}

function changed() {
  ticket.textContent = "No stop chosen yet";
  search();
}

function move(step) {
  if (list.hidden) search();
  if (found.length === 0) return;
  const from = active === -1 && step === -1 ? 0 : active;
  setActive((from + step + found.length) % found.length);
}

field.addEventListener("input", changed);
field.addEventListener("blur", () => show([]));

field.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    move(event.key === "ArrowDown" ? 1 : -1);
  } else if (event.key === "Enter" && active !== -1) {
    event.preventDefault();
    choose(found[active]);
  } else if (event.key === "Escape") {
    if (!list.hidden) return show([]);
    field.value = "";
    changed();
  }
});

const placeOf = (event) => [...list.children].indexOf(event.target.closest("li"));

// Without this the press takes the focus out of the field, and the list is closed before the click arrives.
list.addEventListener("mousedown", (event) => event.preventDefault());
list.addEventListener("mousemove", (event) => {
  const at = placeOf(event);
  if (at !== -1 && at !== active) setActive(at);
});
list.addEventListener("click", (event) => {
  const at = placeOf(event);
  if (at !== -1) choose(found[at]);
});
