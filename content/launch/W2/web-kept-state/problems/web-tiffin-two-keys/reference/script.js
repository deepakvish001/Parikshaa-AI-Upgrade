const dishes = document.querySelectorAll("[name=menu]");
const people = document.querySelector("#people");
const less = document.querySelector("#less");
const more = document.querySelector("#more");
const save = document.querySelector("#save");
const statusLine = document.querySelector("#status");

const MENU = "tiffin-menu";
const PEOPLE = "tiffin-people";
const USUAL = { version: 0, menu: "Dal roti", people: 2 };

let order = USUAL;

function show(text) {
  for (const dish of dishes) dish.checked = dish.value === order.menu;
  people.textContent = order.people;
  less.disabled = order.people === 1;
  more.disabled = order.people === 6;
  statusLine.textContent = text;
}

// Gives the order when the two texts belong together, else null.
function readPair(menuText, peopleText) {
  try {
    const first = JSON.parse(menuText);
    const second = JSON.parse(peopleText);
    if (!Number.isInteger(first.version) || first.version !== second.version) return null;
    return { version: first.version, menu: first.menu, people: second.people };
  } catch {
    return null;
  }
}

function openOrder() {
  const menuText = localStorage.getItem(MENU);
  const peopleText = localStorage.getItem(PEOPLE);
  const pair = readPair(menuText, peopleText);
  order = pair ?? USUAL;

  if (pair) show(`Saved order: version ${pair.version}`);
  else if (menuText === null && peopleText === null) show("Nothing saved yet");
  else show("Saved order damaged, showing the usual one");
}

function putBack(key, text) {
  if (text === null) localStorage.removeItem(key);
  else localStorage.setItem(key, text);
}

function change(part) {
  order = { ...order, ...part };
  show("Not saved yet");
}

for (const dish of dishes) {
  dish.addEventListener("change", () => change({ menu: dish.value }));
}

less.addEventListener("click", () => {
  change({ people: order.people - 1 });
  if (less.disabled) more.focus();
});

more.addEventListener("click", () => {
  change({ people: order.people + 1 });
  if (more.disabled) less.focus();
});

save.addEventListener("click", () => {
  const oldMenu = localStorage.getItem(MENU);
  const oldPeople = localStorage.getItem(PEOPLE);
  const version = order.version + 1;

  try {
    localStorage.setItem(MENU, JSON.stringify({ version, menu: order.menu }));
    localStorage.setItem(PEOPLE, JSON.stringify({ version, people: order.people }));
    order = { ...order, version };
    show(`Saved order: version ${version}`);
  } catch {
    putBack(MENU, oldMenu);
    putBack(PEOPLE, oldPeople);
    show("Not saved: this phone is full");
  }
});

openOrder();
