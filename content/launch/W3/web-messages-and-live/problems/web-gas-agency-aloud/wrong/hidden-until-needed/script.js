const form = document.querySelector("#booking");
const consumer = document.querySelector("#consumer");
const left = document.querySelector("#left");
const done = document.querySelector("#done");
const problem = document.querySelector("#problem");

let stock = 2;
let bookings = 0;
/** Refusals in a row: the number makes the same message new each time. */
let tries = 0;

function tellDone(text) {
  tries = 0;
  problem.textContent = "";
  problem.hidden = true;
  done.hidden = false;
  done.textContent = text;
}

function tellProblem(reason) {
  tries += 1;
  done.textContent = "";
  done.hidden = true;
  problem.hidden = false;
  problem.textContent = `Try ${tries}: ${reason}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const number = consumer.value.trim();
  if (!/^\d{6}$/.test(number)) return tellProblem("the number needs 6 digits");
  if (stock === 0) return tellProblem("no cylinder is left today");

  stock -= 1;
  bookings += 1;
  left.textContent = `${stock === 0 ? "No" : stock} ${stock === 2 ? "cylinders" : "cylinder"} left today`;
  tellDone(`Booking ${bookings} is done for ${number}`);
});
