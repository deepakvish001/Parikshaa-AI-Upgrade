const order = document.querySelector("#order");
const crates = document.querySelector("#crates");

function inOrder(chosen) {
  const copy = [...CRATES];
  if (chosen === "low") copy.sort((a, b) => String(a.price).localeCompare(String(b.price)));
  if (chosen === "high") copy.sort((a, b) => String(b.price).localeCompare(String(a.price)));
  if (chosen === "name") copy.sort((a, b) => a.name.localeCompare(b.name));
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
