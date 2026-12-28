const button = document.querySelector("#bigger");
const letter = document.querySelector(".letter");

button.addEventListener("click", () => {
  const big = letter.classList.toggle("big");
  button.setAttribute("aria-pressed", String(big));
});
