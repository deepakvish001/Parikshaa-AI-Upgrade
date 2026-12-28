const branch = document.querySelector("#branch");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const range = document.querySelector("#range");
const seats = document.querySelector("#seats");

const PAGE_SIZE = 10;
let page = 1;

function rowOf(student) {
  const row = document.createElement("tr");
  for (const text of [student.seat, student.name, student.branch]) {
    const cell = document.createElement("td");
    cell.textContent = text;
    row.append(cell);
  }
  return row;
}

function render() {
  const chosen = STUDENTS.filter((student) => branch.value === "all" || student.branch === branch.value);
  const lastPage = Math.floor(chosen.length / PAGE_SIZE) + 1;
  const start = (page - 1) * PAGE_SIZE;
  const shown = chosen.slice(start, start + PAGE_SIZE);

  seats.replaceChildren(...shown.map(rowOf));
  range.textContent = chosen.length === 0
    ? "No student in this branch"
    : `Showing ${start + 1} to ${start + shown.length} of ${chosen.length}`;
  previous.disabled = page === 1;
  next.disabled = page >= lastPage;
}

previous.addEventListener("click", () => {
  page -= 1;
  render();
});

next.addEventListener("click", () => {
  page += 1;
  render();
});

branch.addEventListener("change", () => {
  page = 1;
  render();
});

render();
