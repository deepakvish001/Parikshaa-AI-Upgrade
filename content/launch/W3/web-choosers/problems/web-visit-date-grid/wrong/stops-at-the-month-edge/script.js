const month = document.querySelector("#month");
const weeks = document.querySelector("#weeks");
const prev = document.querySelector("#prev");
const next = document.querySelector("#next");
const chosenLine = document.querySelector("#chosen");

/** The day that Tab reaches. The grid always shows its month. */
let active = today;
let chosen = null;

const sameDay = (a, b) => a !== null && b !== null && a.getTime() === b.getTime();
const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
const daysIn = (year, monthAt) => new Date(year, monthAt + 1, 0).getDate();
/** 0 for Monday to 6 for Sunday. */
const weekPlace = (date) => (date.getDay() + 6) % 7;

function dayCell(date) {
  const cell = document.createElement("td");
  cell.setAttribute("role", "gridcell");
  cell.setAttribute("aria-label", inWords(date));
  cell.setAttribute("aria-selected", String(sameDay(date, chosen)));
  if (!isOpen(date)) cell.setAttribute("aria-disabled", "true");
  cell.tabIndex = sameDay(date, active) ? 0 : -1;
  cell.textContent = date.getDate();
  return cell;
}

function draw() {
  const year = active.getFullYear();
  const monthAt = active.getMonth();
  const days = daysIn(year, monthAt);
  month.textContent = monthName(active);
  weeks.replaceChildren();
  // The first Monday may lie before day 1: then its number is 0 or less.
  for (let monday = 1 - weekPlace(new Date(year, monthAt, 1)); monday <= days; monday += 7) {
    const row = weeks.insertRow();
    for (let day = monday; day < monday + 7; day++) {
      row.append(day < 1 || day > days ? document.createElement("td") : dayCell(new Date(year, monthAt, day)));
    }
  }
}

function moveTo(date) {
  if (date.getMonth() !== active.getMonth()) return;
  active = date;
  draw();
  weeks.querySelector('[tabindex="0"]').focus();
}

function choose() {
  if (!isOpen(active)) return;
  chosen = active;
  chosenLine.textContent = `Your visit: ${inWords(chosen)}`;
  moveTo(active);
}

function turn(step) {
  const year = active.getFullYear();
  const monthAt = active.getMonth() + step;
  active = new Date(year, monthAt, Math.min(active.getDate(), daysIn(year, monthAt)));
  draw();
}

/** Days from the active one to where a key leads; null for a key that does not move. */
function stepOf(key) {
  const place = weekPlace(active);
  const steps = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -place, End: 6 - place };
  return steps[key] ?? null;
}

weeks.addEventListener("keydown", (event) => {
  const step = stepOf(event.key);
  const picks = event.key === "Enter" || event.key === " ";
  if (step === null && !picks) return;
  event.preventDefault();
  if (picks) choose();
  else moveTo(addDays(active, step));
});

weeks.addEventListener("click", (event) => {
  const cell = event.target.closest('[role="gridcell"]');
  if (cell === null) return;
  moveTo(new Date(active.getFullYear(), active.getMonth(), Number(cell.textContent)));
  choose();
});

prev.addEventListener("click", () => turn(-1));
next.addEventListener("click", () => turn(1));

draw();
