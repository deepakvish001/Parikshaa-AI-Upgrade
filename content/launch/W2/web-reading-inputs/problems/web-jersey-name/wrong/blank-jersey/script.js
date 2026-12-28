const field = document.querySelector("#name-field");
const backName = document.querySelector("#back-name");

field.addEventListener("input", () => {
  backName.textContent = field.value.trim();
});
