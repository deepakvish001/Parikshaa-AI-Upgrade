const button = document.querySelector("#offer-button");
const box = document.querySelector("#offer-box");

function setOpen(open) {
  box.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
}

button.addEventListener("click", () => setOpen(box.hidden));

document.addEventListener("click", (event) => {
  // The way of the click is fixed when it starts, even if the box is redrawn meanwhile.
  const path = event.composedPath();
  if (!path.includes(box) && !path.includes(button)) setOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || box.hidden) return;
  setOpen(false);
  button.focus();
});
