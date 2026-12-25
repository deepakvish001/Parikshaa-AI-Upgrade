const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0] is shelf 1. Return [shelf, count], or [-1, -1].
function winningShift(d, a) {
  let total = 0;
  for (let i = d; i < a.length; i++)
    if (Math.floor(i / d) % 2 === 1) total ^= a[i];
  if (total === 0) return [-1, -1];
  for (let i = d; i < a.length; i++) {
    const count = Math.floor(i / d) % 2 === 1 ? a[i] - (a[i] ^ total) : (a[i - d] ^ total) - a[i - d];
    if (count > 0 && count <= a[i]) return [i + 1, count];
  }
  return [-1, -1];
}

const n = data[0], d = data[1];
const move = winningShift(d, data.slice(2, 2 + n));
console.log(move[0] < 0 ? "-1" : move.join(" "));
