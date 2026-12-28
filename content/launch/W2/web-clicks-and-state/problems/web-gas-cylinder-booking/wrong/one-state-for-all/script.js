const cards = document.querySelectorAll(".card");

const LABELS = { ready: "Book", sending: "Sending", booked: "Booked", failed: "Try again" };

let waiting = false;

for (const card of cards) {
  let state = "ready";
  const button = card.querySelector(".book");
  const line = card.querySelector(".state");

  // The only place that changes the state, so the card always shows it.
  function show(next, text) {
    state = next;
    card.dataset.state = state;
    line.textContent = text;
    button.textContent = LABELS[state];
    button.setAttribute("aria-disabled", String(state === "sending" || state === "booked"));
  }

  button.addEventListener("click", () => {
    if (waiting || state === "booked") return;
    waiting = true;

    show("sending", "Waiting for the agency");
    sendBooking(card.dataset.id, (answer) => {
      waiting = false;
      if (answer.ok) show("booked", `Booked, number ${answer.number}`);
      else show("failed", answer.reason);
    });
  });
}
