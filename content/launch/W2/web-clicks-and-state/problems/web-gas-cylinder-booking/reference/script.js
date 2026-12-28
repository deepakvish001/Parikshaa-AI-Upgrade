const cards = document.querySelectorAll(".card");

const LABELS = { ready: "Book", sending: "Sending", booked: "Booked", failed: "Try again" };

for (const card of cards) {
  const button = card.querySelector(".book");
  const line = card.querySelector(".state");
  let state = "ready"; // each card has its own

  // The only place that changes the state, so the card always shows it.
  function show(next, text) {
    state = next;
    card.dataset.state = state;
    line.textContent = text;
    button.textContent = LABELS[state];
    button.setAttribute("aria-disabled", String(state === "sending" || state === "booked"));
  }

  button.addEventListener("click", () => {
    if (state === "sending" || state === "booked") return;

    show("sending", "Waiting for the agency");
    sendBooking(card.dataset.id, (answer) => {
      if (answer.ok) show("booked", `Booked, number ${answer.number}`);
      else show("failed", answer.reason);
    });
  });
}
