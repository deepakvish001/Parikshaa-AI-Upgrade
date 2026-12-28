const $ = (id) => document.getElementById(id);
let me = null;
let vans = [];

async function send(method, path, body) {
  const answer = await fetch(path, {
    method,
    headers: body && { "content-type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const data = answer.status === 204 ? null : await answer.json();
  return { ok: answer.ok, data };
}

function make(tag, text, className = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

const day = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", timeZone: "UTC" });

async function change(method, path, body, done) {
  const { ok, data } = await send(method, path, body);
  $("says").textContent = ok ? done : data.error;
  await showBookings();
}

function buttonFor(booking, text, status) {
  const button = make("button", text, status === "cancelled" ? "plain" : "");
  button.type = "button";
  button.addEventListener("click", () => change("PATCH", `/api/bookings/${booking.id}`, { status }, `Booking ${booking.id}: ${status}`));
  return button;
}

function vanPicker(booking) {
  const label = make("label", "Van ");
  const select = document.createElement("select");
  const none = new Option("not yet", "");
  none.disabled = true;
  select.append(none, ...vans.map((van) => new Option(van, van)));
  select.value = booking.van ?? "";
  select.addEventListener("change", () => change("PUT", `/api/bookings/${booking.id}/van`, { van: select.value }, `Booking ${booking.id} goes on ${select.value}`));
  label.append(select);
  return label;
}

function card(booking) {
  const li = make("li", "", "panel booking");
  const about = make("div", "", "about");
  about.append(make("strong", `${booking.id} · ${booking.name}`), make("span", booking.address), make("span", `Booked on ${day(booking.bookedOn)}`));
  const state = make("div", "", "state");
  state.append(make("span", booking.status, `tag ${booking.status}`));
  if (booking.status === "booked") {
    if (me.role === "staff") state.append(vanPicker(booking), buttonFor(booking, "Mark delivered", "delivered"));
    else state.append(make("span", booking.van ? `On ${booking.van}` : "Waiting for a van"));
    state.append(buttonFor(booking, "Cancel", "cancelled"));
  }
  li.append(about, state);
  return li;
}

async function showBookings() {
  const { data } = await send("GET", "/api/bookings");
  $("bookings").replaceChildren(...data.toReversed().map(card));
}

async function start() {
  const answer = await send("GET", "/api/me");
  me = answer.ok ? answer.data : null;
  $("sign-in").hidden = answer.ok;
  $("desk").hidden = $("who").hidden = !answer.ok;
  if (!me) return;

  const isStaff = me.role === "staff";
  $("who-name").textContent = me.name;
  $("title").textContent = isStaff ? "All bookings" : "My bookings";
  $("book").hidden = isStaff;
  $("stock").hidden = !isStaff;
  $("says").textContent = "";
  if (isStaff) {
    const { data } = await send("GET", "/api/office");
    vans = data.vans;
    $("stock").elements.full.value = data.full;
  }
  await showBookings();
}

$("sign-in").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const { ok, data } = await send("POST", "/api/sign-in", Object.fromEntries(new FormData(form)));
  $("sign-in-says").textContent = ok ? "" : data.error;
  if (!ok) return;
  form.reset();
  await start();
});

$("sign-out").addEventListener("click", async () => {
  await send("POST", "/api/sign-out");
  await start();
});

$("book").addEventListener("click", () => change("POST", "/api/bookings", undefined, "Booked. We will send a van."));

$("stock").addEventListener("submit", (event) => {
  event.preventDefault();
  change("PUT", "/api/office/stock", { full: event.currentTarget.elements.full.valueAsNumber }, "Stock saved");
});

start();
