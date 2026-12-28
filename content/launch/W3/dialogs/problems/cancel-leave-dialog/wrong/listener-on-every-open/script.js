const title = document.querySelector("#title");
const left = document.querySelector("#left");
const leaves = document.querySelector("#leaves");
const dialog = document.querySelector("#confirm");
const what = document.querySelector("#confirm-what");
const yes = document.querySelector("#yes");
const keep = document.querySelector("#keep");

function countLeft() {
  const n = leaves.children.length;
  left.textContent = n === 0 ? "No leave planned" : `${n} ${n === 1 ? "leave" : "leaves"} planned`;
}

function ask(row) {
  what.textContent = row.querySelector(".what").textContent;
  dialog.showModal();
  keep.focus();
  yes.addEventListener("click", () => {
    dialog.close();
    row.remove();
    countLeft();
    title.focus();
  });
}

for (const button of document.querySelectorAll(".cancel")) button.addEventListener("click", () => ask(button.closest("li")));
keep.addEventListener("click", () => dialog.close());
