const $ = (id) => document.getElementById(id);
const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

async function ask(path, body) {
  const options = body && { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) };
  const answer = await fetch(path, options);
  const data = answer.status === 204 ? null : await answer.json();
  return { ok: answer.ok, data };
}

function make(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function billLine(name, amount) {
  const row = document.createElement("tr");
  const head = make("th", name);
  head.scope = "row";
  row.append(head, make("td", rupees(amount)));
  return row;
}

async function showBill() {
  const { ok, data } = await ask("/stay/bill");
  if (!ok) return;
  const nights = `${data.nights} ${data.nights === 1 ? "night" : "nights"} at ${rupees(data.rate)}`;
  $("bill").replaceChildren(billLine(nights, data.nights * data.rate), billLine("Food", data.food), billLine("Total", data.total));
}

async function showOrders() {
  const { ok, data } = await ask("/kitchen/orders");
  $("kitchen-says").textContent = ok ? (data.length === 0 ? "Nothing ordered yet." : "") : data.error;
  const rows = ok ? data : [];
  $("orders").replaceChildren(
    ...rows.map((order) => {
      const li = make("li", "");
      li.append(make("span", `${order.plates} × ${order.dish}`), make("span", rupees(order.amount)));
      return li;
    }),
  );
}

async function start() {
  const me = await ask("/stay/me");
  $("door").hidden = me.ok;
  $("stay").hidden = !me.ok;
  if (!me.ok) return;
  $("hello").textContent = `Room ${me.data.room} · ${me.data.name}`;
  const { data: menu } = await ask("/kitchen/menu");
  $("menu").replaceChildren(...menu.map((dish) => new Option(`${dish.name}, ${rupees(dish.price)}`, dish.id)));
  await Promise.all([showBill(), showOrders()]);
}

$("door").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const { ok, data } = await ask("/stay/sign-in", Object.fromEntries(new FormData(form)));
  $("door-says").textContent = ok ? "" : data.error;
  if (!ok) return;
  form.reset();
  await start();
});

$("sign-out").addEventListener("click", async () => {
  await ask("/stay/sign-out", {});
  await start();
});

$("order").addEventListener("submit", async (event) => {
  event.preventDefault();
  const { dish, plates } = event.currentTarget.elements;
  const { ok, data } = await ask("/kitchen/orders", { dish: dish.value, plates: plates.valueAsNumber });
  if (ok) await Promise.all([showBill(), showOrders()]);
  else $("kitchen-says").textContent = data.error;
});

start();
