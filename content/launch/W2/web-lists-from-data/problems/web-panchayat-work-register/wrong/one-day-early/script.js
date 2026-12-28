const year = document.querySelector("#year");
const works = document.querySelector("#works");
const total = document.querySelector("#total");
const note = document.querySelector("#note");

function dateText(iso) {
  const date = new Date(`${iso}T00:00:00+05:30`);
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

function rupees(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function rowOf(work) {
  const row = document.createElement("tr");
  for (const text of [dateText(work.date), work.name, rupees(work.amount)]) {
    const cell = document.createElement("td");
    cell.textContent = text;
    row.append(cell);
  }
  return row;
}

function render() {
  const chosen = WORKS.filter((work) => work.date.startsWith(year.value));

  let sum = 0;
  for (const work of chosen) sum += work.amount;

  works.replaceChildren(...chosen.map(rowOf));
  total.textContent = rupees(sum);
  note.textContent = chosen.length === 0 ? "No work in this year" : "";
}

year.addEventListener("change", render);
render();
