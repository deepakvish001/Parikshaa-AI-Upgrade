const search = document.querySelector("#search");
const veg = document.querySelector("#veg");
const count = document.querySelector("#count");
const list = document.querySelector("#list");

function matching(words) {
  return TIFFINS.filter((tiffin) => tiffin.name.toLowerCase().includes(words.toLowerCase()) && (tiffin.veg || !veg.checked));
}

function rowOf(tiffin) {
  const row = document.createElement("li");
  row.textContent = `${tiffin.name} ₹${tiffin.price}`;
  return row;
}

function render() {
  const words = search.value.trim();
  const found = matching(words);

  list.replaceChildren(...found.map(rowOf));
  if (found.length === 0) count.textContent = `No tiffin found for "${words}"`;
  else count.textContent = found.length === 1 ? "1 tiffin" : `${found.length} tiffins`;
}

search.addEventListener("input", render);
veg.addEventListener("change", () => {
  const found = matching("");
  list.replaceChildren(...found.map(rowOf));
  count.textContent = `${found.length} tiffins`;
});
render();
