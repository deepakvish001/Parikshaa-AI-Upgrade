const $ = (id) => document.getElementById(id);

function make(tag, text = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

const counted = (n) => (n === 1 ? "1 person" : `${n} people`);
const path = (what) => `/api/sittings/${$("sitting").value}/${what}`;
const read = async (url) => (await fetch(url)).json();

async function send(url, data) {
  const answer = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data),
  });
  return answer.json();
}

function showTokens(list, groups, empty) {
  const items = groups.map(({ token, name, people }) => {
    const item = make("li");
    item.append(make("b", token), make("span", name), make("small", counted(people)));
    return item;
  });
  if (items.length === 0) items.push(make("li", empty));
  list.replaceChildren(...items);
}

async function showDoor() {
  const { waiting, called } = await read(path("queue"));
  showTokens($("waiting"), waiting, "Nobody is waiting.");
  showTokens($("called"), called, "Nobody has been called yet.");
}

async function showKitchen() {
  const sheet = await read(path("sheet"));
  const totals = { People: sheet.people, Rotis: sheet.rotis, "Rice, kg": sheet.riceKg };
  $("totals").replaceChildren(...Object.entries(totals).map(([name, value]) => {
    const pair = make("div");
    pair.append(make("dt", name), make("dd", value));
    return pair;
  }));
  $("groups").replaceChildren(...sheet.groups.map(({ token, name, people }) => {
    const row = make("tr");
    row.append(make("td", token), make("td", name), make("td", people));
    return row;
  }));
}

async function show() {
  const inKitchen = location.hash === "#kitchen";
  $("door-page").hidden = inKitchen;
  $("kitchen-page").hidden = !inKitchen;
  for (const link of document.querySelectorAll("nav a")) {
    if (link.hash === (inKitchen ? "#kitchen" : "#door")) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  const sitting = (await read("/api/sittings")).find(({ id }) => id === $("sitting").value);
  $("plates").textContent = `${sitting.left} of ${sitting.plates} plates left`;
  $("limit").textContent = `A group is ${sitting.groupLimit} people at most.`;
  await (inKitchen ? showKitchen() : showDoor());
}

$("call").addEventListener("submit", async (event) => {
  event.preventDefault();
  const { called = [], error } = await send(path("call"), { seats: event.target.elements.seats.valueAsNumber });
  const names = called.map(({ token, name }) => `${token} ${name}`).join(", ");
  $("calling").textContent = error ?? (names ? `Please come in: ${names}` : "The next group needs more seats.");
  await show();
});

$("book").addEventListener("submit", async (event) => {
  event.preventDefault();
  const { name, people } = event.target.elements;
  const { token, error } = await send(path("bookings"), { name: name.value, people: people.valueAsNumber });
  $("given").textContent = error ?? `${name.value} has token ${token}.`;
  if (!error) event.target.reset();
  await show();
});

$("sitting").addEventListener("change", () => {
  $("calling").textContent = "";
  $("given").textContent = "";
  show();
});
addEventListener("hashchange", show);

$("sitting").replaceChildren(...(await read("/api/sittings")).map(({ id, name }) => new Option(name, id)));
await show();
