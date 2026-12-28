const low = document.querySelector("#low");
const high = document.querySelector("#high");
const track = document.querySelector("#track");
const range = document.querySelector("#range");
const year = document.querySelector("#year");
const count = document.querySelector("#count");
const list = document.querySelector("#rooms");

const GAP = 1000;

const rupees = (amount) => `₹${amount.toLocaleString("en-IN")}`;

/** How far along the track a rent lies. */
function place(rent) {
  const min = Number(low.min);
  const max = Number(low.max);
  return `${((rent - min) / (max - min)) * 100}%`;
}

function countText(n) {
  if (n === 0) return "No room in this range";
  return n === 1 ? "1 room" : `${n} rooms`;
}

function update() {
  const from = low.valueAsNumber;
  const to = high.valueAsNumber;
  const found = rooms.filter((room) => room.rent >= from && room.rent <= to);

  track.style.setProperty("--from", place(from));
  track.style.setProperty("--to", place(to));
  low.setAttribute("aria-valuetext", rupees(from));
  high.setAttribute("aria-valuetext", rupees(to));
  range.textContent = `${rupees(from)} to ${rupees(to)} a month`;
  year.textContent = `${rupees(from * 12)} to ${rupees(to * 12)} for a year`;
  count.textContent = countText(found.length);
  list.replaceChildren(...found.map(roomCard));
}

// Only the end that moved is put back, so the other one never moves by itself.
low.addEventListener("change", () => {
  low.value = Math.min(low.valueAsNumber, high.valueAsNumber - GAP);
  update();
});

high.addEventListener("change", () => {
  high.value = Math.max(high.valueAsNumber, low.valueAsNumber + GAP);
  update();
});

update();
