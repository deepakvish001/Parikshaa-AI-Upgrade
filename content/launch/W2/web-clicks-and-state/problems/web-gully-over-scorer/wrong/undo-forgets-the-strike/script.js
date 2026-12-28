const buttons = document.querySelectorAll(".ball");
const undo = document.querySelector("#undo");
const score = document.querySelector("#score");
const count = document.querySelector("#count");
const strike = document.querySelector("#strike");
const log = document.querySelector("#log");

const balls = [];
let runs = 0;
let wickets = 0;
let legal = 0;
let striker = BATTERS[0];
let partner = BATTERS[1];

function draw() {
  score.textContent = `${runs} for ${wickets}`;
  count.textContent = `${legal} of 6 balls`;
  strike.textContent = `${striker} is on strike`;
  log.replaceChildren(...balls.map((ball) => {
    const item = document.createElement("li");
    item.textContent = ball;
    return item;
  }));
  for (const button of buttons) button.disabled = legal === 6;
  undo.disabled = balls.length === 0;
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    const ball = button.textContent;
    balls.push(ball);
    if (ball === "Wide") {
      runs += 1;
    } else {
      legal += 1;
      if (ball === "Out") {
        wickets += 1;
        striker = BATTERS[wickets + 1];
      } else {
        runs += Number(ball);
        if (ball === "1" || ball === "3") [striker, partner] = [partner, striker];
      }
    }
    draw();
  });
}

undo.addEventListener("click", () => {
  const ball = balls.pop();
  if (ball === "Wide") {
    runs -= 1;
  } else {
    legal -= 1;
    if (ball === "Out") wickets -= 1;
    else runs -= Number(ball);
  }
  draw();
});
