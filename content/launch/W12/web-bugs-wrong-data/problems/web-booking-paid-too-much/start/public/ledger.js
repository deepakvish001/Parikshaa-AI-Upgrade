const $ = (id) => document.getElementById(id);
const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const day = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "UTC" });

let open;

async function getJson(address) {
  const response = await fetch(address);
  return response.json();
}

function make(tag, text, className = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

function rowOf({ no, family, date, total, paid, balance }) {
  const row = document.createElement("tr");
  const who = document.createElement("td");
  const button = make("button", family);
  button.addEventListener("click", () => showBooking(no));
  who.append(button, make("small", day.format(new Date(date))));
  row.append(who, ...[total, paid, balance].map((rupees) => make("td", money.format(rupees))));
  return row;
}

function lineOf(text, rupees) {
  const line = document.createElement("li");
  line.append(make("span", text), make("span", money.format(rupees)));
  return line;
}

async function showLedger() {
  $("rows").replaceChildren(...(await getJson("/api/ledger")).map(rowOf));
}

async function showBooking(no) {
  const { family, plates, rate, extras, discount, payments } = await getJson(`/api/bookings/${no}`);
  open = no;
  $("family").textContent = `${family} wedding`;
  $("agreed").replaceChildren(
    lineOf(`${plates} plates at ${money.format(rate)}`, plates * rate),
    ...extras.map((extra) => lineOf(extra.name, extra.rupees)),
    ...(discount ? [lineOf("Discount", -discount)] : []),
  );
  $("payments").replaceChildren(...payments.map(({ on, rupees }) => lineOf(day.format(new Date(on)), rupees)));
  $("message").textContent = "";
  $("booking").hidden = false;
}

$("pay").addEventListener("submit", async (event) => {
  event.preventDefault();
  const response = await fetch(`/api/bookings/${open}/payments`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ rupees: $("rupees").valueAsNumber, on: $("on").value }),
  });
  const answer = await response.json();
  await Promise.all([showLedger(), showBooking(open)]);
  $("message").textContent = response.ok ? `Saved. Balance: ${money.format(answer.balance)}` : answer.error;
});

await showLedger();
