const NETS = [1, 2, 3];
const HOURS = ["06:00", "07:00", "16:00", "17:00", "18:00"];
const form = document.querySelector("#book");
const message = document.querySelector("#message");
const board = document.querySelector("#board");

const send = (method, path, body) => fetch(path, {
  method,
  headers: { "content-type": "application/json" },
  body: JSON.stringify(body),
});

function say(text, good) {
  message.textContent = text;
  message.className = good ? "good" : "bad";
}

function cell(booking) {
  const td = document.createElement("td");
  if (!booking) {
    td.className = "free";
    td.textContent = "Free";
    return td;
  }
  const back = document.createElement("button");
  back.className = "back";
  back.textContent = "Give back";
  back.ariaLabel = `Give back Net ${booking.net} at ${booking.hour}`;
  back.addEventListener("click", () => giveBack(booking));
  td.append(booking.name, back);
  return td;
}

async function showBoard() {
  const response = await fetch("/api/bookings");
  const bookings = await response.json();
  board.replaceChildren(...HOURS.map((hour) => {
    const row = document.createElement("tr");
    const head = document.createElement("th");
    head.scope = "row";
    head.textContent = hour;
    row.append(head, ...NETS.map((net) => cell(bookings.find((booking) => booking.net === net && booking.hour === hour))));
    return row;
  }));
}

async function giveBack({ id, net, hour }) {
  const response = await send("DELETE", `/api/bookings/${id}`);
  if (!response.ok) return say("Could not give it back", false);
  say(`Given back: Net ${net} at ${hour}`, true);
  await showBoard();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const net = Number(form.elements.net.value);
  const hour = form.elements.hour.value;
  const response = await send("POST", "/api/bookings", { net, hour, name: form.elements.name.value });
  if (!response.ok) return say("Could not book", false);
  say(`Booked: Net ${net} at ${hour}`, true);
  await showBoard();
});

form.elements.hour.append(...HOURS.map((hour) => new Option(hour)));
await showBoard();
