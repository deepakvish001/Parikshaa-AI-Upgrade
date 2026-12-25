const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function upto(m, want) {
  let total = m / 3n;
  for (let q = m - (m % 3n); q < m; q++) {
    let p = q;
    let digits = 0n;
    while (p > 0n) {
      digits += p % 3n;
      p /= 3n;
    }
    if (digits % 3n === want) total++;
  }
  return total;
}
// L and R are BigInt, c is 'R', 'G' or 'B'. Return the count as a BigInt.
function coachCount(L, R, c) {
  const want = BigInt("RGB".indexOf(c));
  return upto(R, want) - upto(L - 1n, want);
}

const out = [];
for (let k = 0; k < Number(data[0]); k++) out.push(String(coachCount(BigInt(data[1 + 3 * k]), BigInt(data[2 + 3 * k]), data[3 + 3 * k])));
console.log(out.join("\n"));
