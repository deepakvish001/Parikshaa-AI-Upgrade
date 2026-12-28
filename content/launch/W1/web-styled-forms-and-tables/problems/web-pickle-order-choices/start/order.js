// Given: writes the order under the form after every change.
const form = document.querySelector("form");
const order = document.querySelector("#order");

function write() {
  const jar = form.querySelector('[name="jar"]:checked').value;
  const extras = [...form.querySelectorAll('[name="extra"]:checked')].map((box) => box.value);
  order.textContent = [`${jar} jar`, `heat ${form.elements.heat.value}`, ...extras].join(", ");
}

form.addEventListener("input", write);
write();
