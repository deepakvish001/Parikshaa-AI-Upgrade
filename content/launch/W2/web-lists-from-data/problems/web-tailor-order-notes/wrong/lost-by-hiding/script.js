const sort = document.querySelector("#sort");
const urgent = document.querySelector("#urgent");
const orders = document.querySelector("#orders");

function element(tag, text) {
  const made = document.createElement(tag);
  made.textContent = text;
  return made;
}

function cardOf(order) {
  const note = document.createElement("input");
  note.type = "text";
  const noteLabel = element("label", `Note for Salma, order ${order.no}`);
  noteLabel.append(note);

  const cut = document.createElement("input");
  cut.type = "checkbox";
  const cutLabel = document.createElement("label");
  cutLabel.append(cut, `Cut, order ${order.no}`);

  const card = document.createElement("li");
  card.dataset.no = order.no;
  if (order.urgent) card.className = "urgent";
  card.append(
    element("h2", `Order ${order.no}: ${order.customer}`),
    element("p", `${order.garment}, due ${order.dueText}`),
    noteLabel,
    cutLabel,
  );
  return card;
}

function chosenOrders() {
  const chosen = ORDERS.filter((order) => order.urgent || !urgent.checked);
  if (sort.value === "due") chosen.sort((a, b) => a.due.localeCompare(b.due));
  if (sort.value === "customer") chosen.sort((a, b) => a.customer.localeCompare(b.customer));
  return chosen;
}

function render() {
  const old = {};
  for (const card of orders.children) old[card.dataset.no] = card;
  orders.replaceChildren(...chosenOrders().map((order) => old[order.no] ?? cardOf(order)));
}

sort.addEventListener("change", render);
urgent.addEventListener("change", render);
render();
