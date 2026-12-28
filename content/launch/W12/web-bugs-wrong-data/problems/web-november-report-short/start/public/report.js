const $ = (selector) => document.querySelector(selector);
const money = new Intl.NumberFormat("en-IN");
const clock = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "numeric", minute: "2-digit",
});
const calendar = new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" });

function row(...texts) {
  const tr = document.createElement("tr");
  for (const text of texts) {
    const td = document.createElement("td");
    td.textContent = text;
    tr.append(td);
  }
  return tr;
}

const sum = (lines, field) => lines.reduce((total, line) => total + line[field], 0);

async function showReport() {
  const range = new URLSearchParams({ from: $("#from").value, to: $("#to").value });
  const response = await fetch(`/api/report?${range}`);
  const answer = await response.json();
  $("#message").textContent = response.ok ? "" : answer.error;
  const lines = response.ok ? answer : [];
  $("#days").replaceChildren(...lines.map(({ day, bookings, rupees }) =>
    row(calendar.format(new Date(day)), bookings, money.format(rupees))));
  $("#count").textContent = sum(lines, "bookings");
  $("#rupees").textContent = money.format(sum(lines, "rupees"));
}

async function showRegister() {
  const bookings = await (await fetch("/api/bookings")).json();
  $("#register").replaceChildren(...bookings.map(({ start, team, rupees }) =>
    row(clock.format(new Date(start)), team, money.format(rupees))));
}

$("#range").addEventListener("submit", (event) => {
  event.preventDefault();
  showReport();
});

await Promise.all([showReport(), showRegister()]);
