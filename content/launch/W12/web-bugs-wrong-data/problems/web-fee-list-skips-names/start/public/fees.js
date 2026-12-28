const $ = (id) => document.getElementById(id);
const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

let page = 1;

function rowOf(student) {
  const row = document.createElement("tr");
  row.insertCell().textContent = student.roll;
  const who = row.insertCell();
  const name = document.createElement("strong");
  name.textContent = student.name;
  const phone = document.createElement("span");
  phone.textContent = student.phone;
  who.append(name, phone);
  for (const amount of [student.tuition, student.books]) {
    const cell = row.insertCell();
    cell.textContent = amount > 0 ? rupees.format(amount) : "paid";
    cell.className = amount > 0 ? "due" : "paid";
  }
  return row;
}

async function show(wanted) {
  const query = new URLSearchParams(new FormData($("filters")));
  query.set("page", wanted);
  const response = await fetch(`/api/students?${query}`);
  const answer = await response.json();
  page = answer.page;
  $("rows").replaceChildren(...answer.students.map(rowOf));
  $("none").hidden = answer.students.length > 0;
  $("page").textContent = `Page ${page}`;
  $("previous").disabled = page === 1;
  $("next").disabled = !answer.more;
}

$("filters").addEventListener("submit", (event) => {
  event.preventDefault();
  show(1);
});
$("filters").elements.due.addEventListener("change", () => show(1));
$("previous").addEventListener("click", () => show(page - 1));
$("next").addEventListener("click", () => show(page + 1));

const totals = await (await fetch("/api/students/summary")).json();
$("summary").textContent = `${totals.students} students, ${totals.owing} with fees due, ${rupees.format(totals.rupees)} in all`;
await show(1);
