const $ = (id) => document.getElementById(id);
const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;
const read = async (path) => (await fetch(path)).json();

function make(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function row({ token, name, dishes, amount }) {
  const tr = make("tr", "");
  const list = dishes.map((dish) => `${dish.plates} × ${dish.name}`).join(", ");
  tr.append(make("td", token), make("th", name), make("td", list), make("td", rupees(amount)));
  return tr;
}

async function showSheet() {
  const sheet = await read(`/api/days/${$("day").value}/sheet`);
  $("rows").replaceChildren(...sheet.orders.map(row));
  $("plates").textContent = sheet.plates;
  $("count").textContent = sheet.orders.length;
}

async function showDishes() {
  const dishes = await read("/api/dishes");
  $("dishes").replaceChildren(...dishes.map(({ id, name, price }) => {
    const label = make("label", "");
    const input = make("input", "");
    Object.assign(input, { type: "number", min: 0, value: 0, name: `dish ${id}` });
    label.append(make("span", name), make("small", rupees(price)), input);
    return label;
  }));
}

$("day").addEventListener("change", () => $("day").value && showSheet());

$("order").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const dishes = [...form].filter(([name, plates]) => name.startsWith("dish ") && Number(plates) > 0);
  const answer = await fetch("/api/orders", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      day: $("day").value,
      devotee: form.get("devotee") ? Number(form.get("devotee")) : undefined,
      dishes: dishes.map(([name, plates]) => ({ dish: name.slice(5), plates: Number(plates) })),
    }),
  });
  const result = await answer.json();
  $("says").textContent = answer.ok ? `Token ${result.token}` : result.error;
  if (!answer.ok) return;
  $("order").reset();
  await showSheet();
});

await Promise.all([showDishes(), showSheet()]);
