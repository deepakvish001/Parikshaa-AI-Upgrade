const order = document.querySelector("#order");
const crates = document.querySelector("#crates");

let shown = CRATES;

function inOrder(chosen) {
  const copy = chosen === "came" ? [...CRATES] : [...shown];
  if (chosen === "low") copy.sort((a, b) => a.price - b.price);
  if (chosen === "high") copy.sort((a, b) => b.price - a.price);
  if (chosen === "name") copy.sort((a, b) => a.name.localeCompare(b.name));
  shown = copy;
  return copy;
}

function itemOf(crate) {
  const price = document.createElement("strong");
  price.textContent = `₹${crate.price}`;

  const item = document.createElement("li");
  item.append(`${crate.name} `, price);
  return item;
}

function render() {
  crates.replaceChildren(...inOrder(order.value).map(itemOf));
}

order.addEventListener("change", render);
render();
