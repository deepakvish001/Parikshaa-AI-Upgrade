const $ = (id) => document.getElementById(id);
const when = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

let chosen;

function make(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

async function getJson(address) {
  const response = await fetch(address);
  return response.json();
}

function cardOf(trip) {
  const card = document.createElement("button");
  card.type = "button";
  card.setAttribute("aria-pressed", trip.id === chosen);
  card.append(make("strong", trip.to), make("span", when.format(new Date(trip.leaves))), make("span", `${trip.left} of ${trip.seats} seats left`));
  card.addEventListener("click", () => {
    chosen = trip.id;
    $("message").textContent = "";
    show();
  });
  return card;
}

function lineOf({ ticket, name, seats }) {
  const line = document.createElement("li");
  const cancel = make("button", "Cancel");
  cancel.setAttribute("aria-label", `Cancel ${name}`);
  cancel.addEventListener("click", async () => {
    await fetch(`/api/bookings/${ticket}`, { method: "DELETE" });
    show();
  });
  line.append(make("span", name), make("span", seats === 1 ? "1 seat" : `${seats} seats`), cancel);
  return line;
}

async function show() {
  const trips = await getJson("/api/trips");
  chosen ??= trips[0].id;
  const trip = await getJson(`/api/trips/${chosen}`);
  $("trips").replaceChildren(...trips.map(cardOf));
  $("where").textContent = `To ${trip.to}, ₹${trip.fare} a seat`;
  $("passengers").replaceChildren(...trip.passengers.map(lineOf));
  const sold = trip.passengers.reduce((sum, { seats }) => sum + seats, 0);
  $("sold").textContent = `${sold} seats sold, the bus has ${trip.seats}`;
}

$("book").addEventListener("submit", async (event) => {
  event.preventDefault();
  const response = await fetch(`/api/trips/${chosen}/bookings`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: $("name").value, seats: $("seats").valueAsNumber }),
  });
  const answer = await response.json();
  $("message").className = response.ok ? "good" : "bad";
  $("message").textContent = response.ok
    ? `Confirmed: ${answer.name}, ticket ${answer.ticket}, ₹${answer.rupees}.`
    : answer.error;
  show();
});

await show();
