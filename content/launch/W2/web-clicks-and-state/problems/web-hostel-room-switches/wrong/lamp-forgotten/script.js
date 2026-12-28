const switches = document.querySelectorAll(".switch");
const power = document.querySelector("#power");
let watts = 0;

for (const button of switches) {
  button.addEventListener("click", () => {
    const on = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(on));
    watts += on ? Number(button.dataset.watts) : -Number(button.dataset.watts);
    power.textContent = `${watts} W in use`;
  });
}
