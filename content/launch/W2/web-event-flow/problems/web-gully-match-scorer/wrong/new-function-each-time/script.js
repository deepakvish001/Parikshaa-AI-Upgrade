const match = document.querySelector("#match");
const pad = document.querySelector("#pad");
const buttons = [...pad.querySelectorAll("button")];
const newInnings = document.querySelector("#new-innings");
const commentary = document.querySelector("#commentary");
let balls = 0;
let wickets = 0;

function send(name, detail) {
  pad.dispatchEvent(new CustomEvent(name, { bubbles: true, detail }));
}

function setPlaying(playing) {
  buttons.forEach((button) => (button.disabled = !playing));
  newInnings.disabled = playing;
  (playing ? buttons[0] : newInnings).focus();
}

function waitForTwenty() {
  match.addEventListener("twenty-up", playDhol, { once: true });
}

pad.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button === null) return;
  const out = button.matches("[data-out]");
  send("ball", { runs: out ? 0 : Number(button.dataset.runs), out });

  balls += 1;
  if (out) wickets += 1;
  if (balls < 8 && wickets < 3) return;
  send("innings-end");
  setPlaying(false);
});

newInnings.addEventListener("click", () => {
  balls = 0;
  wickets = 0;
  send("innings-start");
  waitForTwenty();
  setPlaying(true);
});

commentary.addEventListener("click", () => {
  const on = commentary.getAttribute("aria-pressed") !== "true";
  commentary.setAttribute("aria-pressed", String(on));
  if (on) match.addEventListener("ball", (event) => sayBall(event));
  else match.removeEventListener("ball", (event) => sayBall(event));
});

// One Tab stop: the button that had the focus last.
pad.addEventListener("focusin", (event) => {
  buttons.forEach((button) => (button.tabIndex = button === event.target ? 0 : -1));
});

pad.addEventListener("keydown", (event) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  const next = buttons[buttons.indexOf(event.target) + step];
  if (next !== undefined) next.focus();
});

buttons.forEach((button, index) => (button.tabIndex = index === 0 ? 0 : -1));
waitForTwenty();
