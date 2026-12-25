const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;

// a * b mod MOD without losing digits
function mulMod(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function inverseOf(base) {
  let e = MOD - 2, out = 1;
  while (e > 0) {
    if (e & 1) out = mulMod(out, base);
    base = mulMod(base, base);
    e >>= 1;
  }
  return out;
}

// coach[k] (1-based) gets value[k] free berths. Return the list of answers.
function planCounts(n, a, coach, value) {
  let product = 1, zeros = 0;
  for (const x of a) {
    if (x === 0) zeros++;
    else product = mulMod(product, x % MOD);
  }
  const answers = [];
  for (let k = 0; k < coach.length; k++) {
    const i = coach[k] - 1, v = value[k], old = a[i];
    if (old === 0) zeros--;
    else product = mulMod(product, inverseOf(old % MOD));
    if (v === 0) zeros++;
    else product = mulMod(product, v % MOD);
    a[i] = v;
    answers.push(zeros ? 0 : product);
  }
  return answers;
}

const n = data[0], q = data[1];
const a = data.slice(2, 2 + n);
const coach = [], value = [];
for (let k = 0; k < q; k++) {
  coach.push(data[2 + n + 2 * k]);
  value.push(data[3 + n + 2 * k]);
}
console.log(planCounts(n, a, coach, value).join("\n"));
