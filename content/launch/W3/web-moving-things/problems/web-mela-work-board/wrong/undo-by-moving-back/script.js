const who = document.querySelector("#who");
const undo = document.querySelector("#undo");
const note = document.querySelector("#note");
const cardTemplate = document.querySelector("#card");

/** Every card of each day in its real order, seen or not. */
let order = days.map((day) => day.cards);
/** Each move that worked. */
const back = { Up: "Down", Down: "Up", Earlier: "Later", Later: "Earlier" };
const past = [];

const seen = (card) => who.value === "" || card.by === who.value;
const buttonOf = (card, move) => document.querySelector(`[aria-label="${move}: ${card.job}"]`);

function makeCard(card) {
  const item = cardTemplate.content.cloneNode(true).firstElementChild;
  item.querySelector(".job").textContent = card.job;
  item.querySelector(".by").textContent = card.by;
  for (const button of item.querySelectorAll("button")) {
    const { move } = button.dataset;
    button.setAttribute("aria-label", `${move}: ${card.job}`);
    button.addEventListener("click", () => press(card, move));
  }
  return item;
}

function draw() {
  days.forEach((day, at) => {
    const box = document.getElementById(day.id);
    const shown = order[at].filter(seen);
    box.querySelector(".cards").replaceChildren(...shown.map(makeCard));
    box.querySelector(".count").textContent = `${shown.length} of ${order[at].length}`;
  });
}

/** Where a move leads: a day and an index there, or the reason why it cannot be done. */
function target(card, move) {
  const day = order.findIndex((cards) => cards.includes(card));
  const at = order[day].indexOf(card);
  if (move === "Up" || move === "Down") {
    const index = move === "Up"
      ? order[day].findLastIndex((other, i) => i < at && seen(other))
      : order[day].findIndex((other, i) => i > at && seen(other));
    return index === -1 ? { refused: "Cannot go further" } : { day, index };
  }
  const next = move === "Earlier" ? day - 1 : day + 1;
  if (days[next] === undefined) return { refused: "Cannot go further" };
  if (order[next].length >= days[next].room) return { refused: `${days[next].name} is full` };
  return { day: next, index: order[next].length };
}

function press(card, move) {
  const { refused = "", day, index } = target(card, move);
  note.textContent = refused;
  if (refused !== "") return;
  past.push({ card, move });
  order = order.map((cards) => cards.filter((other) => other !== card));
  order[day].splice(index, 0, card);
  draw();
  buttonOf(card, move).focus();
}

undo.addEventListener("click", () => {
  const last = past.pop();
  note.textContent = last === undefined ? "Nothing to undo" : "";
  if (last === undefined) return;
  const { day, index } = target(last.card, back[last.move]);
  if (day !== undefined) {
    order = order.map((cards) => cards.filter((other) => other !== last.card));
    order[day].splice(index, 0, last.card);
  }
  draw();
  // A card the filter hides has no button; the focus is on Undo already.
  buttonOf(last.card, last.move)?.focus();
});

who.addEventListener("change", draw);
draw();
