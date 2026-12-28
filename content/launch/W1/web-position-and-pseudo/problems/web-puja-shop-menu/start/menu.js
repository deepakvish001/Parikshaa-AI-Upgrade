const picker = document.querySelector(".picker");
const button = picker.querySelector(".menu-button");

const setOpen = (open) => button.setAttribute("aria-expanded", String(open));
const isOpen = () => button.getAttribute("aria-expanded") === "true";

button.addEventListener("click", () => setOpen(!isOpen()));

picker.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !isOpen()) return;
  setOpen(false);
  button.focus();
});

// The focus went to something outside the menu: close it.
picker.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !picker.contains(event.relatedTarget)) setOpen(false);
});

document.addEventListener("click", (event) => {
  if (!picker.contains(event.target)) setOpen(false);
});
