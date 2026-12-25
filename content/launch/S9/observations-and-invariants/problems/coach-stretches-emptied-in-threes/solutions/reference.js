const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of stretches that can be made all zero.
function countStretches(a) {
  const totals = [0, 0, 0];
  const seen = new Map([["0,0", 1]]);
  let answer = 0;
  for (let i = 0; i < a.length; i++) {
    totals[i % 3] += a[i];
    const key = `${totals[0] - totals[1]},${totals[1] - totals[2]}`;
    const before = seen.get(key) || 0;
    answer += before;
    seen.set(key, before + 1);
  }
  return answer;
}

console.log(countStretches(data.slice(1)));
