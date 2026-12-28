const $ = (id) => document.getElementById(id);
const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
const day = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" });
const money = (paise) => rupees.format(paise / 100);

let open;

async function ask(address, method = "GET", body) {
  const response = await fetch(address, {
    method,
    headers: { "content-type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const answer = await response.json();
  $("message").textContent = response.ok ? "" : answer.error;
  return response.ok ? answer : null;
}

function make(tag, ...inside) {
  const element = document.createElement(tag);
  element.append(...inside);
  return element;
}

function rowOf(name, note, paise) {
  return make("tr", make("td", name, make("small", note)), make("td", money(paise)));
}

async function showList() {
  const list = await ask(`/api/bookings?dish=${encodeURIComponent($("dish").value)}`);
  $("list").replaceChildren(...list.map(({ no, family, date }) => {
    const button = make("button", family, make("small", day.format(new Date(date))));
    button.setAttribute("aria-pressed", no === open);
    button.addEventListener("click", () => showBooking(no));
    return make("li", button);
  }));
  if (list.length === 0) $("list").append(make("li", "No wedding has this dish."));
  return list;
}

async function showMenu() {
  $("old").replaceChildren(...(await ask("/api/menu")).map(({ id, name }) => new Option(name, id)));
}

async function showBooking(no) {
  open = no;
  const bill = await ask(`/api/bookings/${no}/bill`);
  const sheet = await ask(`/api/bookings/${no}/kitchen`);
  $("family").textContent = `${bill.family} wedding, bill ${no}`;
  $("date").textContent = day.format(new Date(bill.date));
  $("lines").replaceChildren(
    ...bill.lines.map(({ name, plates, rate, paise }) => rowOf(name, `${plates} plates at ${money(rate)}`, paise)),
    ...bill.extras.map(({ name, paise }) => rowOf(name, "extra", paise)),
  );
  $("total").textContent = money(bill.total);
  $("slips").replaceChildren(...bill.slips.map(({ family, paise }) => rowOf(family, "", paise)));
  $("together").textContent = money(bill.slips.reduce((sum, { paise }) => sum + paise, 0));
  $("kitchen").replaceChildren(...sheet.map(({ name, plates }) => make("li", name, make("span", `${plates} plates`))));
  await showList();
}

$("search").addEventListener("submit", (event) => {
  event.preventDefault();
  showList();
});

$("extra").addEventListener("submit", async (event) => {
  event.preventDefault();
  const added = await ask(`/api/bookings/${open}/extras`, "POST", { name: $("what").value, rupees: $("rupees").value.trim() });
  if (!added) return;
  $("extra").reset();
  await showBooking(open);
});

$("rename").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!(await ask(`/api/menu/${$("old").value}`, "PATCH", { name: $("new").value }))) return;
  $("rename").reset();
  await showMenu();
  await showBooking(open);
});

await showMenu();
const [first] = await showList();
await showBooking(first.no);
