const $ = (id) => document.getElementById(id);
const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const day = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" });
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const MOST_TRIES = 5;

let shown;
let key = crypto.randomUUID();

function make(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function receiptOf({ receipt, rupees }) {
  const line = document.createElement("li");
  line.append(make("span", receipt), make("strong", money.format(rupees)));
  return line;
}

async function showBooking(no) {
  const response = await fetch(`/api/bookings/${no}`);
  const booking = await response.json();
  $("booking").hidden = !response.ok;
  $("missing").textContent = response.ok ? "" : booking.error;
  if (!response.ok) return;
  shown = booking.no;
  $("family").textContent = `${booking.family} wedding`;
  $("date").textContent = day.format(new Date(booking.date));
  for (const field of ["total", "paid", "balance"]) $(field).textContent = money.format(booking[field]);
  $("payments").replaceChildren(...booking.payments.map(receiptOf));
}

async function send(payment) {
  const request = {
    method: "POST",
    headers: { "content-type": "application/json", "idempotency-key": key },
    body: JSON.stringify(payment),
  };
  for (let tries = 1; ; tries += 1) {
    try {
      return await fetch("/api/payments", request);
    } catch (error) {
      if (tries === MOST_TRIES) throw error;
      $("message").textContent = "The connection is slow, trying again…";
      await pause(1000 * tries);
    }
  }
}

$("find").addEventListener("submit", async (event) => {
  event.preventDefault();
  $("message").textContent = "";
  key = crypto.randomUUID();
  await showBooking($("no").value);
});

$("rupees").addEventListener("change", () => {
  key = crypto.randomUUID();
});

$("pay").addEventListener("submit", async (event) => {
  event.preventDefault();
  $("message").textContent = "Paying…";
  try {
    const response = await send({ booking: shown, rupees: $("rupees").valueAsNumber });
    const answer = await response.json();
    if (response.ok) key = crypto.randomUUID();
    $("message").textContent = response.ok
      ? `Thank you. ${money.format(answer.rupees)} received, receipt ${answer.receipt}.`
      : answer.error;
    await showBooking(shown);
  } catch {
    $("message").textContent = "No connection. Press Pay advance again in a moment.";
  }
});

await showBooking($("no").value);
