const form = document.querySelector("#booking");
const consumer = document.querySelector("#consumer");
const left = document.querySelector("#left");
const note = document.querySelector("#note");

let stock = 2;
let bookings = 0;

// The booking works. Your code: say each message in the right live region.
function tellDone(text) {
  note.textContent = text;
}

function tellProblem(reason) {
  note.textContent = reason;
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
