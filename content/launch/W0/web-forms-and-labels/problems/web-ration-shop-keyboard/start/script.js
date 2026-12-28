const form = document.querySelector("form");
const note = document.querySelector("#note");
const result = document.querySelector("#result");

document.querySelector("#help")?.addEventListener("click", () => {
  note.hidden = !note.hidden;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  result.textContent = "Asked. Your bags will be ready.";
});
