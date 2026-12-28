const button = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");
const wide = matchMedia("(width >= 760px)");

const close = () => menu.classList.remove("open");

button.addEventListener("click", () => menu.classList.toggle("open"));

menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) close();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    close();
    button.focus();
  }
});

wide.addEventListener("change", close);
