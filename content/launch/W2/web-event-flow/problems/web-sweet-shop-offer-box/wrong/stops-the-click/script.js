const button = document.querySelector("#offer-button");
const box = document.querySelector("#offer-box");

function setOpen(open) {
  box.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
}

button.addEventListener("click", (event) => {
  event.stopPropagation();
  setOpen(box.hidden);
});

box.addEventListener("click", (event) => event.stopPropagation());

document.addEventListener("click", () => setOpen(false));

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || box.hidden) return;
  setOpen(false);
  button.focus();
});
