const form = document.querySelector("#booking");
const rows = document.querySelector("#rows");
const emptyRow = document.querySelector("#empty-row");
const add = document.querySelector("#add");
const limit = document.querySelector("#limit");
const ticket = document.querySelector("#ticket");

let count = 1;

// Draws all the rows again.
function draw() {
  rows.replaceChildren();
  for (let number = 1; number <= count; number++) {
    const copy = emptyRow.content.cloneNode(true);
    copy.querySelector("legend").textContent = `Passenger ${number}`;
    copy.querySelector(".remove").disabled = count === 1;
    for (const label of copy.querySelectorAll("label")) {
      const field = copy.querySelector(`#${label.htmlFor}`);
      field.id = `${field.id}-${number}`;
      label.htmlFor = field.id;
    }
    rows.append(copy);
  }
  add.disabled = count === 6;
  limit.textContent = add.disabled ? "One ticket holds 6 passengers at most" : "";
}

add.addEventListener("click", () => {
  count += 1;
  draw();
  rows.lastElementChild.querySelector("input").focus();
});

rows.addEventListener("click", (event) => {
  if (!event.target.closest(".remove")) return;
  count -= 1;
  draw();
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
