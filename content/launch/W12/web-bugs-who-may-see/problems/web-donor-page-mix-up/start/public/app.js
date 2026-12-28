const $ = (id) => document.getElementById(id);
const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

async function ask(path, body) {
  const res = await fetch(path, body && {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  return { ok: res.ok, data: res.status === 204 ? {} : await res.json() };
}

function make(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

const lines = (list, none) => (list.length === 0 ? [make("li", none)] : list.map((text) => make("li", text)));

async function showMenu() {
  const { ok, data } = await ask("/api/menu");
  if (ok) $("menu").replaceChildren(...data.flatMap(({ day, dishes }) => [make("dt", day), make("dd", dishes.join(", "))]));
}

async function showEvents() {
  const { ok, data } = await ask(`/api/events?month=${$("month").value}`);
  if (ok) $("events").replaceChildren(...lines(data.map((e) => `${e.date} · ${e.title}`), "Nothing planned yet"));
}

async function showMine() {
  const { ok, data } = await ask("/api/me/donations");
  $("signin").hidden = ok;
  $("mine").hidden = $("signout").hidden = !ok;
  if (!ok) return;
  $("greeting").textContent = `Good morning, ${data.name}`;
  $("gifts").replaceChildren(...lines(data.gifts.map((g) => `${g.date} · ${g.purpose} · ${rupees(g.amount)}`), "No gifts yet"));
  $("total").textContent = `Together ${rupees(data.total)} · PAN ${data.pan}`;
}

function onSubmit(id, work) {
  $(id).addEventListener("submit", async (event) => {
    event.preventDefault();
    await work(Object.fromEntries(new FormData(event.target)));
  });
}

onSubmit("signin", async (fields) => {
  const { ok, data } = await ask("/api/signin", fields);
  $("message").textContent = ok ? "" : data.error;
  if (ok) await showMine();
});

onSubmit("certificate", async ({ year }) => {
  const { ok, data } = await ask(`/api/me/certificate/${year}`);
  $("paper").textContent = ok ? `${data.name}, PAN ${data.pan}, gave ${rupees(data.total)} in ${data.year}.` : data.error;
});

$("signout").addEventListener("click", async () => {
  await ask("/api/signout", {});
  location.reload();
});
$("month").addEventListener("change", showEvents);
await Promise.all([showMenu(), showEvents(), showMine()]);
