const field = document.querySelector("#name-field");
const backName = document.querySelector("#back-name");

function showName() {
  const name = field.value.trim();
  backName.textContent = name === "" ? "YOUR NAME" : name;
}

field.addEventListener("change", showName);
