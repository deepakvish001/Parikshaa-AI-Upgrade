const form = document.querySelector("#camp-form");
const thanks = document.querySelector("#thanks");

// What to say about each field, in the order of the page. "" means it is right.
const rules = {
  name: (value) => (value === "" ? "Write your name" : ""),
  age: (value) => {
    if (value === "") return "Write your age";
    return Number(value) >= 18 && Number(value) <= 65 ? "" : "Age must be from 18 to 65";
  },
  weight: (value) => {
    if (value === "") return "Write your weight";
    return Number(value) >= 45 ? "" : "Weight must be 45 kg or more";
  },
  group: (value) => (value === "" ? "Choose your blood group" : ""),
};

// Shows or clears the message of one field, and says whether the field is right.
function check(id) {
  const field = document.querySelector(`#${id}`);
  const message = rules[id](field.value.trim());

  document.querySelector(`#${id}-error`).textContent = message;
  if (message === "") field.removeAttribute("aria-invalid");
  else field.setAttribute("aria-invalid", "true");
  return message === "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const first = Object.keys(rules).find((id) => !check(id));
  const wrong = first === undefined ? [] : [first];

  if (wrong.length === 0) {
    const name = document.querySelector("#name").value.trim();
    thanks.textContent = `Thank you, ${name}. See you at the camp.`;
  } else {
    thanks.textContent = "";
    document.querySelector(`#${wrong[0]}`).focus();
  }
});
