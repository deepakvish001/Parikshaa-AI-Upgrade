const button = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");
const wide = matchMedia("(width >= 760px)");

const isOpen = () => button.getAttribute("aria-expanded") === "true";
const setOpen = (open) => {
  button.setAttribute("aria-expanded", String(open));
  menu.style.display = open ? "block" : "none";
};

button.addEventListener("click", () => setOpen(!isOpen()));

menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isOpen()) {
    setOpen(false);
    button.focus();
  }
});

wide.addEventListener("change", () => setOpen(false));
