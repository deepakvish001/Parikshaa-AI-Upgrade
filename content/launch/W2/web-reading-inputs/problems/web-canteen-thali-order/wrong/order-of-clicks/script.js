const form = document.querySelector("form");
const order = document.querySelector("#order");
const total = document.querySelector("#total");

let extras = ["Papad"];

function update() {
  const thali = form.querySelector("[name=thali]:checked");
  let sum = Number(thali.dataset.price);
  for (const input of form.querySelectorAll("[name=extra]:checked")) sum += Number(input.dataset.price);

  order.textContent = [thali.value, ...extras].join(" + ");
  total.textContent = `₹${sum}`;
}

for (const input of form.querySelectorAll("input")) {
  input.addEventListener("change", () => {
    if (input.name === "extra") {
      extras = input.checked ? [...extras, input.value] : extras.filter((name) => name !== input.value);
    }
    update();
  });
}
update();
