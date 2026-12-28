const $ = (id) => document.getElementById(id);
let openId = null;

function make(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
}

const day = (text) => new Date(`${text}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

async function showStays() {
  const stays = await (await fetch("/api/stays")).json();
  $("stays").replaceChildren(...stays.map((stay) => {
    const button = make("button");
    button.type = "button";
    button.setAttribute("aria-pressed", String(stay.id === openId));
    const left = stay.leftAt === null ? "not left yet" : `left ${stay.leftAt}`;
    button.append(make("strong", stay.guest), make("span", stay.room), make("small", `${day(stay.in)} to ${day(stay.out)}, ${left}`));
    button.addEventListener("click", () => open(stay));
    const item = make("li");
    item.append(button);
    return item;
  }));
  return stays;
}

async function open(stay) {
  openId = stay.id;
  $("message").textContent = "";
  $("slip").textContent = await (await fetch(`/api/stays/${stay.id}/slip`)).text();
  $("checkout").hidden = stay.leftAt !== null;
  $("checkout").elements.out.value = stay.out;
  await showStays();
}

async function showMonth() {
  const month = $("month").value;
  if (!month) return;
  const [{ rooms }, income] = await Promise.all(["calendar", "income"].map(async (what) => (await fetch(`/api/${what}/${month}`)).json()));
  const [year, number] = month.split("-").map(Number);
  const days = Array.from({ length: new Date(Date.UTC(year, number, 0)).getUTCDate() }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`);
  const head = make("tr");
  head.append(make("th", "Room"), ...days.map((date) => make("th", String(Number(date.slice(8))))));
  const rows = rooms.map(({ room, taken }) => {
    const row = make("tr");
    row.append(make("th", room), ...days.map((date) => {
      const cell = make("td", undefined, taken.includes(date) ? "taken" : "");
      cell.title = `${room}, ${day(date)}: ${taken.includes(date) ? "taken" : "free"}`;
      return cell;
    }));
    return row;
  });
  $("calendar").replaceChildren(head, ...rows);
  $("income").textContent = `${income.nights} nights, rent ₹${income.amount.toLocaleString("en-IN")}`;
}

$("print").addEventListener("click", () => window.print());
$("month").addEventListener("change", showMonth);
$("checkout").addEventListener("submit", async (event) => {
  event.preventDefault();
  const { out, leftAt } = event.target.elements;
  const answer = await fetch(`/api/stays/${openId}/checkout`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ out: out.value, leftAt: leftAt.value.trim() }),
  });
  const result = await answer.json();
  if (!answer.ok) return void ($("message").textContent = result.error);
  await open(result);
  await showMonth();
  $("message").textContent = `${result.guest} has left.`;
});

const stays = await showStays();
await Promise.all([open(stays[0]), showMonth()]);
