const plate = document.querySelector("#plate");
const statusLine = document.querySelector("#status");

// Capital letters and digits only.
const tidy = (text) => text.toUpperCase().replace(/[^A-Z0-9]/g, "");

function update() {
  const cursor = plate.selectionStart;
  const number = tidy(plate.value);

  if (plate.value !== number) {
    plate.value = number;
    plate.setSelectionRange(cursor, cursor);
  }

  const complete = /^[A-Z]{2}\d{2}[A-Z]{1,2}\d{4}$/.test(number);
  statusLine.classList.toggle("complete", complete);
  if (number === "") statusLine.textContent = "Type the vehicle number";
  else statusLine.textContent = complete ? "Complete" : "Not a complete number";
}

plate.addEventListener("input", update);
