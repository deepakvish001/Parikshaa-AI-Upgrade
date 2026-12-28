const buses = document.querySelectorAll("#buses button");
const statusLine = document.querySelector("#status");
const seatList = document.querySelector("#seats");
const again = document.querySelector("#again");

let chosen = null;
let latest = 0;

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

  let givenUp = false;
  const timer = setTimeout(() => {
    givenUp = true;
    show(`No answer from the ${bus} bus`);
    again.hidden = false;
  }, 10000);

  const seats = await askSeats(bus);
  clearTimeout(timer);
  if (mine !== latest || givenUp) return;
  show(`Free seats to ${bus}: ${seats.length}`, seats);
}

for (const button of buses) {
  button.addEventListener("click", () => ask(button));
}

again.addEventListener("click", () => {
  chosen.focus();
  ask(chosen);
});
