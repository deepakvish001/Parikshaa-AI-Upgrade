const button = document.querySelector("#offer-button");
const box = document.querySelector("#offer-box");

function setOpen(open) {
  box.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
}

button.addEventListener("click", () => setOpen(box.hidden));

document.addEventListener("click", (event) => {
  if (!box.contains(event.target) && !button.contains(event.target)) setOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || box.hidden) return;
  setOpen(false);
  button.focus();
});
