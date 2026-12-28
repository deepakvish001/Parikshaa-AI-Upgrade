const title = document.querySelector("#title");
const left = document.querySelector("#left");
const leaves = document.querySelector("#leaves");
const dialog = document.querySelector("#confirm");
const what = document.querySelector("#confirm-what");
const yes = document.querySelector("#yes");
const keep = document.querySelector("#keep");

/** The row the dialog asks about, while it is open. */
let asked = null;

function ask(row) {
  asked = row;
  what.textContent = row.querySelector(".what").textContent;
  dialog.showModal();
  keep.focus();
}

function countLeft() {
  const n = leaves.children.length;
  left.textContent = n === 0 ? "No leave planned" : `${n} ${n === 1 ? "leave" : "leaves"} planned`;
}

leaves.addEventListener("click", (event) => {
  const button = event.target.closest(".cancel");
  if (button !== null) ask(button.closest("li"));
});

// Closing a modal dialog gives the focus back to the button that opened it.
keep.addEventListener("click", () => dialog.close());

yes.addEventListener("click", () => {
  dialog.close();
  asked.remove();
  countLeft();
  // That button is gone with its row, so the focus needs a new home.
  title.focus();
});
