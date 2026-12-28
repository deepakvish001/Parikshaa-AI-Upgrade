const PRICE = 260;
const MAX = 3;

const seats = [...document.querySelectorAll(".seat")];
const summary = document.querySelector("#summary");
const message = document.querySelector("#message");

let picked = [];

function toggle(seat) {
  const name = seat.textContent;
  if (picked.includes(name)) picked = picked.filter((other) => other !== name);
  else if (picked.length === MAX) {
    message.textContent = `You can pick at most ${MAX} seats`;
    return;
  } else picked.push(name);
  seat.setAttribute("aria-pressed", String(picked.includes(name)));
  message.textContent = "";
  const word = picked.length === 1 ? "seat" : "seats";
  summary.textContent = picked.length === 0 ? "No seat picked" : `${picked.length} ${word}: ${picked.join(", ")}. Total ₹${picked.length * PRICE}`;
}

for (const seat of seats) seat.addEventListener("click", () => toggle(seat));
