const filter = document.querySelector("#filter");
const balls = document.querySelector("#balls");
const more = document.querySelector("#more");
const empty = document.querySelector("#empty");

const STEP = 5;
let limit = STEP;

function lineOf(ball) {
  const over = document.createElement("strong");
  over.textContent = ball.over;

  const line = document.createElement("li");
  line.className = ball.kind;
  line.tabIndex = -1;
  line.append(over, ` ${ball.text}`);
  return line;
}

function render() {
  const kind = filter.querySelector("input:checked").value;
  const chosen = BALLS.filter((ball) => kind === "all" || ball.kind === kind);
  const left = chosen.length - limit;

  balls.replaceChildren(...chosen.slice(0, limit).map(lineOf));
  more.textContent = `Show ${Math.min(left, STEP)} more`;
  more.hidden = left <= 0;
  empty.textContent = chosen.length === 0 ? "No ball of this kind" : "";
}

more.addEventListener("click", () => {
  const firstNew = limit;
  limit += STEP;
  render();
  balls.children[firstNew].focus();
});

filter.addEventListener("change", () => {
  limit = STEP;
  render();
});

render();
