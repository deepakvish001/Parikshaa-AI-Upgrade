const field = document.querySelector("#name-field");
const backName = document.querySelector("#back-name");
const name = field.value.trim();

field.addEventListener("input", () => {
  backName.textContent = name === "" ? "YOUR NAME" : name;
});
