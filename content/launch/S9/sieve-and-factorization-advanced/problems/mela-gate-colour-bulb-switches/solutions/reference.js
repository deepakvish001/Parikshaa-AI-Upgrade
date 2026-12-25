const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// colour[i] is the colour of bulb i, for i = 1..n. Return the fewest presses.
function minPresses(n, c, colour) {
  const added = new Array(n + 1).fill(0);
  let total = 0;
  for (let i = 1; i <= n; i++) {
    const need = (c - ((colour[i] + added[i]) % c)) % c;
    total += need;
    if (need) {
      for (let j = i + i; j <= n; j += i) added[j] += need;
    }
  }
  return total;
}

const n = data[0];
const c = data[1];
console.log(String(minPresses(n, c, [0, ...data.slice(2)])));
