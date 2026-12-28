const switches = document.querySelectorAll(".switch");
const power = document.querySelector("#power");

// The attribute holds text, so compare it with the text "true".
const isOn = (button) => button.getAttribute("aria-pressed") === "true";

function showPower() {
  let watts = 0;
  for (const button of switches) {
    if (isOn(button)) watts += Number(button.dataset.watts);
  }
  power.textContent = `${watts} W in use`;
}

let on = false;

for (const button of switches) {
  button.addEventListener("click", () => {
    on = !on;
    button.setAttribute("aria-pressed", String(on));
    showPower();
  });
}
