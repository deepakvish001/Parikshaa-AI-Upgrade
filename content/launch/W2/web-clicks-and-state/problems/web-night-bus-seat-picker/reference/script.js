const PRICE = 260;
const MAX = 3;

const seats = [...document.querySelectorAll(".seat")];
const summary = document.querySelector("#summary");
const message = document.querySelector("#message");

const isPicked = (seat) => seat.getAttribute("aria-pressed") === "true";

function showSummary() {
  // `seats` is in the order of the bus, so what is left after the filter is too.
  const names = seats.filter(isPicked).map((seat) => seat.textContent);
  if (names.length === 0) {
    summary.textContent = "No seat picked";
    return;
  }
  const word = names.length === 1 ? "seat" : "seats";
  summary.textContent = `${names.length} ${word}: ${names.join(", ")}. Total ₹${names.length * PRICE}`;
}

function toggle(seat) {
  const pick = !isPicked(seat);
  if (pick && seats.filter(isPicked).length === MAX) {
    message.textContent = `You can pick at most ${MAX} seats`;
    return;
  }
  seat.setAttribute("aria-pressed", String(pick));
  message.textContent = "";
  showSummary();
}

for (const seat of seats) seat.addEventListener("click", () => toggle(seat));
