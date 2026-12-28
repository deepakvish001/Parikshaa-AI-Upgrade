const form = document.querySelector("#booking");
const rows = document.querySelector("#rows");
const emptyRow = document.querySelector("#empty-row");
const add = document.querySelector("#add");
const limit = document.querySelector("#limit");
const ticket = document.querySelector("#ticket");

// How many rows were ever made. It only goes up, so no id comes twice.
let made = 1;

// Brings everything that depends on the number of rows up to date.
function tidy() {
  const all = [...rows.children];
  all.forEach((row) => {
    row.querySelector(".remove").disabled = all.length === 1;
  });
  add.disabled = all.length === 6;
  limit.textContent = add.disabled ? "One ticket holds 6 passengers at most" : "";
}

add.addEventListener("click", () => {
  const copy = emptyRow.content.cloneNode(true);
  made += 1;
  for (const label of copy.querySelectorAll("label")) {
    const field = copy.querySelector(`#${label.htmlFor}`);
    field.id = `${field.id}-${made}`;
    label.htmlFor = field.id;
  }
  copy.querySelector("legend").textContent = `Passenger ${rows.children.length + 1}`;
  rows.append(copy);
  tidy();
  rows.lastElementChild.querySelector("input").focus();
});

rows.addEventListener("click", (event) => {
  const button = event.target.closest(".remove");
  if (!button) return;
  button.closest("fieldset").remove();
  tidy();
  add.focus();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const ages = data.getAll("age");
  const berths = data.getAll("berth");

  const lines = data.getAll("name").map((name, index) => {
    const line = document.createElement("li");
    line.textContent = `${index + 1}. ${name}, ${ages[index]}, ${berths[index]}`;
    return line;
  });
  ticket.replaceChildren(...lines);
});
