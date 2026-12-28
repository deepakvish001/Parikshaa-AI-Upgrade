// Given: the totals, the note about the corner, and the answer to "Save the week".
const form = document.querySelector("form");

form.addEventListener("change", (event) => {
  const row = event.target.closest("tr");
  const fields = [...row.querySelectorAll("input")];
  const total = fields.reduce((sum, field) => sum + Number(field.value), 0);
  row.querySelector(".total").textContent = fields.every((field) => field.checkValidity()) ? total.toFixed(1) : "Check";
});

// What lies on top in the corner of the box, after every scroll.
const box = document.querySelector(".box");
box.addEventListener("scroll", () => {
  const edge = box.getBoundingClientRect();
  const cell = document.elementFromPoint(edge.left + 20, edge.top + 20)?.closest("th, td");
  if (cell) document.querySelector("#corner").textContent = cell.textContent.trim() || "a field";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#answer").textContent = "The week is saved.";
});
