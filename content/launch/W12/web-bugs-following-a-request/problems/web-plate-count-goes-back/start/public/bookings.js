const list = document.querySelector("#list");
const card = document.querySelector("#card");
const rupees = (amount) => `₹${amount.toLocaleString("en-IN")}`;
const day = (date) => new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

async function send(method, path, body) {
  const response = await fetch(`/api/bookings${path}`, {
    method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  return response.json();
}

function draw(booking) {
  const item = card.content.cloneNode(true).querySelector("li");
  const plates = item.querySelector(".plates");
  const advance = item.querySelector(".advance");
  const message = item.querySelector(".message");
  const tell = (answer, good) => {
    message.className = answer.error ? "message bad" : "message good";
    message.textContent = answer.error ?? good;
  };
  const showStatus = (status) => {
    item.querySelector(".status").textContent = status;
    item.classList.toggle("cancelled", status === "cancelled");
    item.querySelector(".work").hidden = status === "cancelled";
  };
  const showMoney = (paid) => {
    item.querySelector(".money").textContent = `${rupees(booking.rate)} a plate · advance ${rupees(paid)}`;
  };

  item.querySelector("h2").textContent = `${booking.family}, ${booking.event}`;
  item.querySelector(".when").textContent = `${day(booking.date)} · ${booking.hall}`;
  plates.elements.plates.value = booking.plates;
  showMoney(booking.advance);
  showStatus(booking.status);

  plates.addEventListener("submit", async (event) => {
    event.preventDefault();
    const answer = await send("PATCH", `/${booking.id}`, { plates: plates.elements.plates.valueAsNumber });
    tell(answer, `Saved: ${answer.plates} plates`);
  });
  advance.addEventListener("submit", async (event) => {
    event.preventDefault();
    const answer = await send("POST", `/${booking.id}/advance`, { rupees: advance.elements.rupees.valueAsNumber });
    tell(answer, "The advance is noted");
    if (!answer.error) showMoney(answer.advance);
    advance.reset();
  });
  item.querySelector(".cancel").addEventListener("click", async () => {
    const answer = await send("POST", `/${booking.id}/cancel`);
    tell(answer, "The booking is cancelled");
    if (!answer.error) showStatus(answer.status);
  });
  return item;
}

const response = await fetch("/api/bookings");
list.append(...(await response.json()).map(draw));
