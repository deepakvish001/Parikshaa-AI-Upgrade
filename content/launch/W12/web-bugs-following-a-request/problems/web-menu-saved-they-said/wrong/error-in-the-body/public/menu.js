const form = document.querySelector("#add");
const menu = document.querySelector("#menu");
const HEADINGS = { "Starter": "Starters", "Main course": "Main course", "Sweet": "Sweets" };

function tell(saved, problem = "") {
  document.querySelector("#saved").textContent = saved;
  document.querySelector("#problem").textContent = problem;
}

async function send(method, path, body) {
  const response = await fetch(path, {
    method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const answer = await response.json();
  return { ok: !answer.error, answer };
}

function drawDish({ id, dish, rate }) {
  const row = document.createElement("li");
  const name = document.createElement("span");
  const field = document.createElement("input");
  const button = document.createElement("button");
  name.textContent = dish;
  field.type = "number";
  field.value = rate;
  field.ariaLabel = `Rate of ${dish}`;
  button.textContent = "Change";
  button.ariaLabel = `Change ${dish}`;
  button.addEventListener("click", async () => {
    const { ok, answer } = await send("PATCH", `/api/menu/${id}`, { rate: field.valueAsNumber });
    if (!ok) return tell("", answer.error);
    tell(`Saved: ${dish}, ₹${field.value} a plate`);
    await showMenu();
  });
  row.append(name, field, button);
  return row;
}

async function showMenu() {
  const response = await fetch("/api/menu");
  if (!response.ok) return tell("", "The menu could not be loaded");
  const dishes = await response.json();
  menu.replaceChildren(...Object.entries(HEADINGS).map(([kind, heading]) => {
    const section = document.createElement("section");
    const title = document.createElement("h2");
    const list = document.createElement("ul");
    title.textContent = heading;
    list.append(...dishes.filter((dish) => dish.kind === kind).map(drawDish));
    section.append(title, list);
    return section;
  }));
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const { dish, kind, rate } = form.elements;
  const { ok, answer } = await send("POST", "/api/menu", { dish: dish.value, kind: kind.value, rate: rate.valueAsNumber });
  if (!ok) return tell("", answer.error);
  tell(`Saved: ${dish.value}, ₹${rate.value} a plate`);
  form.reset();
  await showMenu();
});

await showMenu();
