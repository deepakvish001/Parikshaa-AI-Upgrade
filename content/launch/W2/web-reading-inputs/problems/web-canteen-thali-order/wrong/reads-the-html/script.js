const form = document.querySelector("form");
const order = document.querySelector("#order");
const total = document.querySelector("#total");

function update() {
  // The thali and the extras that are chosen now, in the order of the page.
  const chosen = [...form.querySelectorAll("input[checked]")];

  let sum = 0;
  for (const input of chosen) sum += Number(input.dataset.price);

  order.textContent = chosen.map((input) => input.value).join(" + ");
  total.textContent = `₹${sum}`;
}

for (const input of form.querySelectorAll("input")) input.addEventListener("change", update);
update();
