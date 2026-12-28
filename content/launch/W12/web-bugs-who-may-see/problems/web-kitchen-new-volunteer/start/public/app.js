const $ = (id) => document.getElementById(id);
const roles = ["volunteer", "storekeeper"];

async function send(method, path, body) {
  const answer = await fetch(path, {
    method,
    headers: body && { "content-type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const data = answer.status === 204 ? null : await answer.json();
  $("says").textContent = answer.ok || answer.status === 401 ? "" : data.error;
  return { ok: answer.ok, data };
}

function make(tag, ...inside) {
  const element = document.createElement(tag);
  element.append(...inside);
  return element;
}

function rolePicker(volunteer) {
  const select = make("select", ...roles.map((role) => new Option(role, role)));
  select.value = volunteer.role;
  select.setAttribute("aria-label", `Role of ${volunteer.name}`);
  select.addEventListener("change", async () => {
    const { ok } = await send("PUT", `/api/volunteers/${volunteer.id}/role`, { role: select.value });
    await start();
    if (ok) $("says").textContent = `${volunteer.name} is now a ${select.value}`;
  });
  return select;
}

function person(volunteer, me) {
  const mayChange = me.role === "storekeeper" && volunteer.id !== me.id;
  const role = make("span", volunteer.role);
  role.className = `tag ${volunteer.role}`;
  return make("li", make("div", make("strong", volunteer.name), make("span", `${volunteer.phone} · ${volunteer.days}`)), mayChange ? rolePicker(volunteer) : role);
}

async function start() {
  const { ok, data: me } = await send("GET", "/api/me");
  $("door").hidden = ok;
  $("inside").hidden = $("sign-out").hidden = !ok;
  if (!ok) return;

  $("hello").textContent = `Namaste, ${me.name}`;
  $("me").elements.phone.value = me.phone;
  $("me").elements.days.value = me.days;
  const { data: everyone } = await send("GET", "/api/volunteers");
  $("volunteers").replaceChildren(...everyone.map((volunteer) => person(volunteer, me)));

  $("store").hidden = me.role !== "storekeeper";
  if (me.role !== "storekeeper") return;
  const { data: lines } = await send("GET", "/api/ledger");
  $("ledger").replaceChildren(
    ...lines.map((line) => make("tr", ...[line.date, line.item, line.in, line.out, line.left].map((cell) => make("td", String(cell))))),
  );
}

$("sign-in").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const { ok, data } = await send("POST", "/api/sign-in", Object.fromEntries(new FormData(form)));
  if (!ok) return void ($("says").textContent = data.error);
  form.reset();
  await start();
});

$("join").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const details = Object.fromEntries(new FormData(form));
  if (!(await send("POST", "/api/volunteers", details)).ok) return;
  await send("POST", "/api/sign-in", { phone: details.phone, password: details.password });
  form.reset();
  await start();
});

$("me").addEventListener("submit", async (event) => {
  event.preventDefault();
  const { phone, days } = event.currentTarget.elements;
  const { ok } = await send("PATCH", "/api/me", { phone: phone.value, days: days.value });
  if (!ok) return;
  await start();
  $("says").textContent = "Saved";
});

$("sign-out").addEventListener("click", async () => {
  await send("POST", "/api/sign-out");
  await start();
});

start();
