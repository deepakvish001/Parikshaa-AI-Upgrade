// The scoreboard, the dhol and Bittu. This file is fixed.
// It knows nothing of the pad's buttons. It only listens on #match for
//   ball            detail: { runs: a number, out: true or false }
//   innings-end
//   innings-start
const board = document.querySelector("#match");
const show = (selector, text) => (document.querySelector(selector).textContent = text);
const fromPad = (event) => event.target.closest("#pad") !== null;
let total = { runs: 0, wickets: 0, balls: 0 };
let dholCount = 0;

function drawScore() {
  show("#score", `${total.runs}/${total.wickets}`);
  show("#balls", `Ball ${total.balls} of 8`);
}

board.addEventListener("ball", (event) => {
  if (!fromPad(event)) return;
  total.balls += 1;
  total.runs += event.detail.runs;
  if (event.detail.out) total.wickets += 1;
  drawScore();
  // Sent after every ball while the team has 20 runs or more.
  if (total.runs >= 20) board.dispatchEvent(new CustomEvent("twenty-up"));
});

board.addEventListener("innings-end", (event) => {
  if (!fromPad(event)) return;
  const row = document.createElement("li");
  row.textContent = `${total.runs}/${total.wickets} in ${total.balls} balls`;
  document.querySelector("#innings").append(row);
});

board.addEventListener("innings-start", (event) => {
  if (!fromPad(event)) return;
  total = { runs: 0, wickets: 0, balls: 0 };
  drawScore();
});

// For you: call this once an innings, when the team passes 20.
function playDhol() {
  dholCount += 1;
  show("#dhol", `Dhol played: ${dholCount}`);
}

// For you: a listener for the event ball. It writes one line of commentary.
function sayBall(event) {
  const words = { 0: "Dot ball. Total silence.", 1: "Quick single!", 2: "Two, the ball is under a scooter.", 3: "Three! The drain helped.", 4: "Four, off Guptaji's gate!", 6: "Six! Verma aunty is coming out." };
  const line = document.createElement("li");
  line.textContent = event.detail.out ? "Out! One tip, one hand." : words[event.detail.runs];
  document.querySelector("#lines").prepend(line);
}
