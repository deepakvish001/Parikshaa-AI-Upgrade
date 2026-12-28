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
  note.value = notes[order.customer] ?? "";
  note.addEventListener("input", () => {
    notes[order.customer] = note.value;
  });
  const noteLabel = element("label", `Note for Salma, order ${order.no}`);
  noteLabel.append(note);

  const cut = document.createElement("input");
  cut.type = "checkbox";
  cut.checked = cuts[order.customer] ?? false;
  cut.addEventListener("change", () => {
    cuts[order.customer] = cut.checked;
  });
  const cutLabel = document.createElement("label");
  cutLabel.append(cut, `Cut, order ${order.no}`);

  const card = document.createElement("li");
  if (order.urgent) card.className = "urgent";
  card.append(
    element("h2", `Order ${order.no}: ${order.customer}`),
    element("p", `${order.garment}, due ${order.dueText}`),
    noteLabel,
    cutLabel,
  );
  return card;
}

const notes = {};
const cuts = {};

function chosenOrders() {
  const chosen = ORDERS.filter((order) => order.urgent || !urgent.checked);
  if (sort.value === "due") chosen.sort((a, b) => a.due.localeCompare(b.due));
  if (sort.value === "customer") chosen.sort((a, b) => a.customer.localeCompare(b.customer));
  return chosen;
}

function render() {
  orders.replaceChildren(...chosenOrders().map(cardOf));
}

sort.addEventListener("change", render);
urgent.addEventListener("change", render);
render();
