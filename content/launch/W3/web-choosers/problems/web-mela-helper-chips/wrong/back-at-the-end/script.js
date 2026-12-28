const field = document.querySelector("#helper");
const list = document.querySelector("#names");
const chips = document.querySelector("#chips");
const note = document.querySelector("#note");

const MOST = 4;

let free = [...people];
let chosen = [];
/** True after the first Backspace: the next one removes the last chip. */
let marked = false;

function noteText() {
  const n = chosen.length;
  if (marked) return `Press Backspace again to remove ${chosen.at(-1)}`;
  if (n === 0) return "Choose up to 4 helpers";
  return n === MOST ? "The team is full: 4 of 4" : `${n} of 4 chosen`;
}

function setMarked(on) {
  marked = on;
  chips.lastElementChild?.classList.toggle("is-marked", on);
  note.textContent = noteText();
}

function chip(name) {
  const item = document.createElement("li");
  item.className = "chip";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "remove";
  button.setAttribute("aria-label", `Remove ${name}`);
  button.addEventListener("click", () => removeByButton(name));
  item.append(name, button);
  return item;
}

function setChosen(names) {
  chosen = names;
  chips.replaceChildren(...chosen.map(chip));
  // A disabled field would lose the focus, and Backspace with it.
  field.readOnly = chosen.length === MOST;
  setMarked(false);
}

function without(gone) {
  free.push(gone);
  return chosen.filter((name) => name !== gone);
}

function removeByButton(name) {
  const at = chosen.indexOf(name);
  setChosen(without(name));
  const near = chips.children[at] ?? chips.lastElementChild;
  (near?.querySelector("button") ?? field).focus();
}

suggest(
  field,
  list,
  () => free,
  (name) => {
    free = free.filter((other) => other !== name);
    setChosen([...chosen, name]);
  },
);

field.addEventListener("keydown", (event) => {
  if (event.key !== "Backspace" || field.value !== "" || chosen.length === 0) return;
  if (marked) setChosen(without(chosen.at(-1)));
  else setMarked(true);
});
field.addEventListener("input", () => setMarked(false));
field.addEventListener("blur", () => setMarked(false));

setChosen([]);
