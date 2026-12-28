const buses = document.querySelectorAll("#buses button");
const statusLine = document.querySelector("#status");
const seatList = document.querySelector("#seats");
const again = document.querySelector("#again");

let chosen = null;
let latest = 0;

const noAnswer = (ms) => new Promise((resolve) => setTimeout(resolve, ms, null));

function show(text, seats = []) {
  statusLine.textContent = text;
  seatList.replaceChildren(...seats.map((seat) => {
    const item = document.createElement("li");
    item.textContent = seat;
    return item;
  }));
}

async function ask(button) {
  const { bus } = button.dataset;
  const mine = ++latest;
  chosen = button;
  for (const other of buses) other.setAttribute("aria-pressed", String(other === button));
  again.hidden = true;
  show(`Asking the ${bus} bus…`);

  const seats = await Promise.race([askSeats(bus), noAnswer(10000)]);
  if (mine !== latest) return;

  if (seats === null) {
    show(`No answer from the ${bus} bus`);
    again.hidden = false;
  } else {
    show(`Free seats to ${bus}: ${seats.length}`, seats);
  }
}

for (const button of buses) {
  button.addEventListener("click", () => ask(button));
}

again.addEventListener("click", () => {
  chosen.focus();
  ask(chosen);
});
