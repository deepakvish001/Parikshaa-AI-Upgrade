const board = document.querySelector("#board");
const boxes = {
  Team: document.querySelector("#team"),
  Reserves: document.querySelector("#reserves"),
};
const said = document.querySelector("#said");

/** The runner in hand, and where they were picked up. */
let held = null;

function placeOf(name) {
  const list = lists.Team.includes(name) ? "Team" : "Reserves";
  return { list, index: lists[list].indexOf(name) };
}

function makeRow(name) {
  const row = document.createElement("li");
  const runner = document.createElement("button");
  runner.type = "button";
  runner.className = "runner";
  runner.textContent = name;
  runner.setAttribute("aria-pressed", String(held?.name === name));
  row.append(runner);
  return row;
}

function draw() {
  for (const list of Object.keys(lists)) boxes[list].replaceChildren(...lists[list].map(makeRow));
}

/** Draws the lists, gives the focus back to this runner and says where they are. */
function show(name, word = "") {
  draw();
  const { list, index } = placeOf(name);
  boxes[list].children[index].firstElementChild.focus();
  said.textContent = `${name}, ${word}${index + 1} of ${lists[list].length} in ${list}`;
}

function put(name, to) {
  const from = placeOf(name);
  lists[from.list].splice(from.index, 1);
  lists[to.list].splice(to.index, 0, name);
}

function pickUp(name) {
  held = { name, from: placeOf(name) };
  show(name, "picked up, ");
}

function putDown() {
  const { name } = held;
  held = null;
  show(name, "put down, ");
}

function goBack() {
  const { name, from } = held;
  put(name, from);
  held = null;
  draw();
  said.textContent = `${name}, back, ${from.index + 1} of ${lists[from.list].length} in ${from.list}`;
}

/** Every move of the runner in hand comes through here. */
function carry(to) {
  const from = placeOf(held.name);
  if (to.list !== from.list) {
    if (to.list === "Team" && lists.Team.length === TEAM_ROOM) {
      said.textContent = "Team is full";
      return;
    }
  } else if (to.index === from.index || lists[to.list][to.index] === undefined) return;
  put(held.name, to);
  show(held.name);
}

function placeAfter(key, { list, index }) {
  if (key === "ArrowUp") return { list, index: index - 1 };
  if (key === "ArrowDown") return { list, index: index + 1 };
  if (key === "ArrowLeft") return { list: "Team", index };
  if (key === "ArrowRight") return { list: "Reserves", index };
  return null;
}

// Space and Enter click a button by themselves.
board.addEventListener("click", (event) => {
  const name = event.target.closest(".runner")?.textContent;
  if (name === undefined) return;
  if (held?.name === name) putDown();
  else pickUp(name);
});

board.addEventListener("keydown", (event) => {
  if (held === null || event.target.textContent !== held.name) return;
  if (event.key === "Escape") return goBack();
  const to = placeAfter(event.key, placeOf(held.name));
  if (to === null) return;
  event.preventDefault();
  carry(to);
});

draw();
