const buttons = document.querySelectorAll(".ball");
const undo = document.querySelector("#undo");
const score = document.querySelector("#score");
const count = document.querySelector("#count");
const strike = document.querySelector("#strike");
const log = document.querySelector("#log");

// The balls so far, such as ["1", "Wide", "Out"]. The rest is worked out from them.
let balls = [];
let before = [];

function playThrough() {
  let runs = 0;
  let wickets = 0;
  let legal = 0;
  let striker = BATTERS[0];
  let partner = BATTERS[1];

  for (const ball of balls) {
    if (ball === "Wide") {
      runs += 1;
      continue;
    }
    legal += 1;
    if (ball === "Out") {
      wickets += 1;
      striker = BATTERS[wickets + 1];
    } else {
      runs += Number(ball);
      if (ball === "1" || ball === "3") [striker, partner] = [partner, striker];
    }
  }
  return { runs, wickets, legal, striker };
}

function draw() {
  const { runs, wickets, legal, striker } = playThrough();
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
    before = [...balls];
    balls.push(button.textContent);
    draw();
  });
}

undo.addEventListener("click", () => {
  balls = [...before];
  draw();
});
