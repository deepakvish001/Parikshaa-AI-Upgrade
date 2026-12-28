const form = document.querySelector("#bank-form");
const account = document.querySelector("#account");
const again = document.querySelector("#again");
const state = document.querySelector("#state");
const saved = document.querySelector("#saved");

function compare() {
  const filled = account.value !== "" && again.value !== "";
  const message = filled && account.value !== again.value ? "The two account numbers are not the same" : "";

  if (!filled) state.textContent = "Write the number in both fields";
  else state.textContent = message === "" ? "Both numbers are the same" : message;
  saved.textContent = "";
}

account.addEventListener("input", compare);
again.addEventListener("input", compare);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  again.setCustomValidity(account.value === again.value ? "" : "The two account numbers are not the same");
  saved.textContent = `Account ending ${account.value.slice(-4)} saved`;
});
