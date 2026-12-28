const $ = (id) => document.getElementById(id);
const cards = new Map();

async function send(method, address, body) {
  const response = await fetch(address, {
    method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  return { ok: response.ok, answer: await response.json() };
}

async function getJson(address) {
  const response = await fetch(address);
  return response.json();
}

function say(place, ok, text) {
  place.className = ok ? "good" : "bad";
  place.textContent = text;
}

function make(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function newCard({ id, name, notice, version }) {
  const card = $("card").content.cloneNode(true).firstElementChild;
  const text = card.querySelector("textarea");
  let opened = version;
  card.querySelector("h2").textContent = name;
  text.value = notice;
  card.querySelector("form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const { ok, answer } = await send("PATCH", `/api/batches/${id}`, { notice: text.value, version: opened });
    if (ok) opened = answer.version;
    say(card.querySelector("[role=status]"), ok, ok ? "Saved" : answer.error);
  });
  $("batches").append(card);
  $("batch").append(new Option(name, id));
  cards.set(id, card);
  return card;
}

async function show() {
  const [batches, students] = await Promise.all([getJson("/api/batches"), getJson("/api/students")]);
  for (const batch of batches) {
    const card = cards.get(batch.id) ?? newCard(batch);
    card.querySelector(".seats").textContent = `${batch.students.length} of ${batch.seats} seats taken`;
    card.querySelector("ol").replaceChildren(...batch.students.map(({ name }) => make("li", name)));
  }
  const chosen = $("student").value;
  $("student").replaceChildren(...students.map(({ roll, name, batch }) => {
    const place = batches.find(({ id }) => id === batch)?.name ?? "in no batch";
    return new Option(`${name} (${place})`, roll);
  }));
  if (chosen) $("student").value = chosen;
}

$("move").addEventListener("submit", async (event) => {
  event.preventDefault();
  const { ok, answer } = await send("PUT", `/api/students/${$("student").value}/batch`, { batch: $("batch").value });
  await show();
  say($("moved"), ok, ok ? `${answer.name} is moved, slip ${answer.slip}` : answer.error);
});

await show();
