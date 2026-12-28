const DAYS = ["1", "2", "3"];
const STAGES = ["lawn", "hall", "steps"];
const dayButtons = document.querySelectorAll("[data-day]");
const stageButtons = document.querySelectorAll("[data-stage]");

// The two choices, read from the address. What is missing or unknown gets its default.
function readHash() {
  const parts = new URLSearchParams(location.hash.slice(1));
  const day = parts.get("day");
  const stage = parts.get("stage");
  return {
    day: DAYS.includes(day) ? day : "1",
    stage: STAGES.includes(stage) ? stage : "lawn",
  };
}

function show() {
  const { day, stage } = readHash();
  showProgramme(day, stage);
}

function choose(change) {
  const now = readHash();
  const next = { ...now, ...change };
  if (next.day === now.day && next.stage === now.stage) return;
  history.replaceState(null, "", `#day=${next.day}&stage=${next.stage}`);
  show();
}

for (const button of dayButtons) {
  button.addEventListener("click", () => choose({ day: button.dataset.day }));
}
for (const button of stageButtons) {
  button.addEventListener("click", () => choose({ stage: button.dataset.stage }));
}

window.addEventListener("hashchange", show);
show();
