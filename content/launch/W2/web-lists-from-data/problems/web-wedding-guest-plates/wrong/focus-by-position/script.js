const heading = document.querySelector("#heading");
const total = document.querySelector("#total");
const families = document.querySelector("#families");

const MOST = 20;
let guests = FAMILIES.map((family) => ({ ...family }));

function inOrder() {
  return [...guests].sort((a, b) => b.plates - a.plates);
}

function count(number, one, many) {
  return `${number} ${number === 1 ? one : many}`;
}

function element(tag, text) {
  const made = document.createElement(tag);
  made.textContent = text;
  return made;
}

function buttonOf(action, text, name, disabled = false) {
  const button = element("button", text);
  button.type = "button";
  button.dataset.action = action;
  button.setAttribute("aria-label", name);
  button.disabled = disabled;
  return button;
}

function rowOf(family) {
  const row = document.createElement("li");
  row.dataset.id = family.id;
  row.append(
    element("h2", family.name),
    element("p", count(family.plates, "plate", "plates")),
    buttonOf("less", "−", `One plate less for ${family.name}`, family.plates === 1),
    buttonOf("more", "+", `One plate more for ${family.name}`, family.plates === MOST),
    buttonOf("remove", "Remove", `Remove ${family.name}`),
  );
  return row;
}

function render() {
  let plates = 0;
  for (const family of guests) plates += family.plates;

  families.replaceChildren(...inOrder().map(rowOf));
  total.textContent = guests.length === 0
    ? "No family on the list"
    : `${count(guests.length, "family", "families")}, ${count(plates, "plate", "plates")}`;
}

function focusButton(place, action) {
  const row = families.children[place];
  const button = row.querySelector(`[data-action="${action}"]`);
  if (!button.disabled) button.focus();
  else row.querySelector("button:enabled").focus();
}

function change(id, action) {
  const place = inOrder().findIndex((guest) => guest.id === id);
  const family = guests.find((guest) => guest.id === id);
  family.plates += action === "more" ? 1 : -1;
  render();
  focusButton(place, action);
}

function remove(id) {
  const place = inOrder().findIndex((guest) => guest.id === id);
  guests = guests.filter((guest) => guest.id !== id);
  render();

  if (guests.length === 0) heading.focus();
  else focusButton(Math.min(place, guests.length - 1), "remove");
}

families.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const id = Number(button.closest("li").dataset.id);
  const action = button.dataset.action;
  if (action === "remove") remove(id);
  else change(id, action);
});

render();
