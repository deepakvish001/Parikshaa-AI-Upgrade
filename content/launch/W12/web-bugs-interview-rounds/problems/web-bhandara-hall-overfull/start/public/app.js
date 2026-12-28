const $ = (id) => document.getElementById(id);
const day = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
let open = null;

async function send(method, path, body) {
  const answer = await fetch(path, {
    method,
    headers: body && { "content-type": "application/json" },
    body: body && JSON.stringify(body),
  });
  return { ok: answer.ok, data: await answer.json() };
}

function make(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function card({ id, day: on, at, seats, taken, left }) {
  const button = make("button", "");
  button.type = "button";
  const bar = make("progress", "");
  bar.max = seats;
  bar.value = taken;
  bar.setAttribute("aria-label", "Seats taken");
  button.append(make("span", `${day(on)}, ${at}`), make("strong", left > 0 ? `${left} left` : "Full"), bar, make("small", `${taken} of ${seats} taken`));
  if (id === open) button.setAttribute("aria-current", "true");
  button.addEventListener("click", () => {
    open = id;
    $("says").textContent = "";
    show();
  });
  const li = make("li", "");
  li.append(button);
  return li;
}

function tokenLine({ token, name, seats }) {
  const li = make("li", "");
  const button = make("button", "Cancel");
  button.type = "button";
  button.setAttribute("aria-label", `Cancel token ${token}`);
  button.addEventListener("click", async () => {
    const { ok, data } = await send("POST", `/api/bookings/${token}/cancel`);
    $("says").textContent = ok ? `Token ${token} is cancelled` : data.error;
    await show();
  });
  li.append(make("b", token), make("span", name), make("span", `${seats} ${seats === 1 ? "plate" : "plates"}`), button);
  return li;
}

async function show() {
  const { data: sittings } = await send("GET", "/api/sittings");
  open ??= sittings.at(-1).id;
  const { data: kitchen } = await send("GET", `/api/sittings/${open}/kitchen`);
  const now = sittings.find(({ id }) => id === open);
  $("sittings").replaceChildren(...sittings.map(card));
  $("when").textContent = `Book for ${day(now.day)}, ${now.at}`;
  $("plates").textContent = kitchen.plates;
  $("tokens").replaceChildren(...kitchen.tokens.map(tokenLine));
}

$("book").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const { name, phone, seats } = form.elements;
  const { ok, data } = await send("POST", `/api/sittings/${open}/bookings`, { name: name.value, phone: phone.value, seats: seats.valueAsNumber });
  $("says").textContent = ok ? `Token ${data.token} for ${data.name}` : data.error;
  if (ok) form.reset();
  await show();
});

await show();
