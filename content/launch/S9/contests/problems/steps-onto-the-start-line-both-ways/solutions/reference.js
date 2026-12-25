const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function lineTouches(n, L, moves) {
  let at = 0;
  let beeps = 0;
  for (const move of moves) {
    const to = at + move;
    if (move > 0) beeps += Math.floor(to / L) - Math.floor(at / L);
    else beeps += Math.floor((at - 1) / L) - Math.floor((to - 1) / L);
    at = to;
  }
  return beeps;
}

console.log(String(lineTouches(data[0], data[1], data.slice(2))));
