const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function totalTime(n, m, shown) {
  let total = 0;
  let before = 0;
  for (const now of shown) {
    total += m + (((now - before - m) % 60) + 60) % 60;
    before = now;
  }
  return total;
}

console.log(String(totalTime(data[0], data[1], data.slice(2))));
