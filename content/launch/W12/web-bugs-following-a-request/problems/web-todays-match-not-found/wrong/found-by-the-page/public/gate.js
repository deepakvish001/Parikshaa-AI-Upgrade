const title = document.querySelector("#board-title");
const teams = document.querySelector("#teams");
const details = document.querySelector("#details");
const next = document.querySelector("#next");
const fixtures = document.querySelector("#fixtures");

const day = (date) => new Date(date).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const versus = (match) => `${match.home} v ${match.away}`;

async function ask(path) {
  const response = await fetch(`/api/matches${path}`);
  return response.json();
}

async function matchToday() {
  const list = await ask("/");
  const now = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  return list.find((match) => match.date === now) ?? { error: "No match today" };
}

async function showOnBoard(path, heading) {
  const match = path === "/today" ? await matchToday() : await ask(path);
  title.textContent = heading;
  teams.textContent = match.error ?? versus(match);
  details.textContent = match.error
    ? ""
    : `${day(match.date)}, ${match.time} · ${match.overs} overs · ${match.entry ? `Entry ₹${match.entry}` : "Free entry"}`;
}

async function showNext() {
  const match = await ask("/next");
  next.textContent = match.error ?? `${day(match.date)}, ${match.time}: ${versus(match)}`;
}

async function showFixtures() {
  for (const match of await ask("/")) {
    const button = document.createElement("button");
    button.type = "button";
    const when = document.createElement("span");
    when.textContent = `${day(match.date)}, ${match.time}`;
    const who = document.createElement("strong");
    who.textContent = versus(match);
    button.append(when, who);
    button.addEventListener("click", () => showOnBoard(`/${match.id}`, `Match ${match.id}`));
    const item = document.createElement("li");
    item.append(button);
    fixtures.append(item);
  }
}

const showToday = () => showOnBoard("/today", "Today's match");
document.querySelector("#back").addEventListener("click", showToday);

await Promise.all([showToday(), showNext(), showFixtures()]);
