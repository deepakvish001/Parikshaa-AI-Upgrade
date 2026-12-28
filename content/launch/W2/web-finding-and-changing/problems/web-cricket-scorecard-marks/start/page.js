// The runs of both innings. The six rows stay on the page; only the runs in them change.
const innings = {
  "First innings": [
    { name: "Asha", runs: 54, out: true },
    { name: "Bela", runs: 0, out: true },
    { name: "Chitra", runs: 23, out: true },
    { name: "Divya", runs: 8, out: true },
    { name: "Esha", runs: 61, out: false },
    { name: "Farah", runs: 0, out: false },
  ],
  "Second innings": [
    { name: "Asha", runs: 0, out: true },
    { name: "Bela", runs: 50, out: true },
    { name: "Chitra", runs: 49, out: false },
    { name: "Divya", runs: 103, out: false },
    { name: "Esha", runs: 0, out: false },
    { name: "Farah", runs: 0, out: true },
  ],
};

const rows = document.querySelectorAll(".row");
const buttons = document.querySelectorAll(".innings button");

function showInnings(title) {
  for (const button of buttons) button.setAttribute("aria-pressed", String(button.textContent === title));
  innings[title].forEach((batter, i) => {
    rows[i].querySelector(".runs").textContent = batter.out ? batter.runs : `${batter.runs}*`;
  });
  innings[title].forEach((batter, i) => markRow(rows[i], batter));
}

for (const button of buttons) button.addEventListener("click", () => showInnings(button.textContent));

showInnings("First innings");
