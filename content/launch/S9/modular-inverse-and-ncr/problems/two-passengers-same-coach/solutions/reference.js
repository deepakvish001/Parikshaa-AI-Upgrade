const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;

// a * b mod MOD without losing digits
function mulMod(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function inverseOf(base) {
  let e = MOD - 2, out = 1;
  base %= MOD;
  while (e > 0) {
    if (e & 1) out = mulMod(out, base);
    base = mulMod(base, base);
    e >>= 1;
  }
  return out;
}

// left[k] and right[k] are the block of draw k (1-based). Return the list of answers.
function sameCoach(n, c, left, right) {
  const total = new Array(n + 1).fill(0);
  const square = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    total[i + 1] = total[i] + c[i];
    square[i + 1] = square[i] + c[i] * c[i];
  }
  const answers = [];
  for (let k = 0; k < left.length; k++) {
    const t = total[right[k]] - total[left[k] - 1];
    const s = square[right[k]] - square[left[k] - 1];
    if (t < 2) answers.push(-1);
    else answers.push(mulMod((s - t) % MOD, inverseOf(t * (t - 1))));
  }
  return answers;
}

const n = data[0], q = data[1];
const c = data.slice(2, 2 + n);
const left = [], right = [];
for (let k = 0; k < q; k++) {
  left.push(data[2 + n + 2 * k]);
  right.push(data[3 + n + 2 * k]);
}
console.log(sameCoach(n, c, left, right).join("\n"));
