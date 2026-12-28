const box = document.querySelector("#notice-box");
const bell = document.querySelector("#bell");
const panel = document.querySelector("#notices");
const title = document.querySelector("#notices-title");
const list = document.querySelector("#notice-list");
const count = document.querySelector("#count");
const none = document.querySelector("#none");

function show(open) {
  panel.hidden = !open;
  bell.setAttribute("aria-expanded", String(open));
}

bell.addEventListener("click", () => show(panel.hidden));

list.addEventListener("click", (event) => {
  const button = event.target.closest(".read");
  if (button === null) return;
  button.closest("li").remove();
  count.textContent = list.children.length;
  none.hidden = list.children.length > 0;
  title.focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || panel.hidden) return;
  show(false);
  bell.focus();
});

document.addEventListener("click", (event) => {
  if (event.target.closest("#notice-box") === null) show(false);
});

box.addEventListener("focusout", (event) => {
  const next = event.relatedTarget;
  // No next element: the click was on plain text, and the click listener decides.
  if (next !== null && !box.contains(next)) show(false);
});
