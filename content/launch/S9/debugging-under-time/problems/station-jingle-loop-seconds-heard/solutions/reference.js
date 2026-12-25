const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// len is an array of BigInt, ask is an array of [l, r, j] (l and r BigInt, j a number). Return q BigInt answers.
function loopSeconds(n, len, q, ask) {
  const before = [0n];
  for (let i = 0; i < n; i++) before.push(before[i] + len[i]);
  const period = before[n];
  const heard = (x, j) => {
    let rest = (x % period) - before[j - 1];
    if (rest < 0n) rest = 0n;
    if (rest > len[j - 1]) rest = len[j - 1];
    return (x / period) * len[j - 1] + rest;
  };
  return ask.map(([l, r, j]) => heard(r, j) - heard(l - 1n, j));
}

const n = Number(data[0]);
const q = Number(data[1]);
const len = [];
for (let i = 0; i < n; i++) len.push(BigInt(data[2 + i]));
const ask = [];
for (let i = 0; i < q; i++) {
  const at = 2 + n + 3 * i;
  ask.push([BigInt(data[at]), BigInt(data[at + 1]), Number(data[at + 2])]);
}
console.log(loopSeconds(n, len, q, ask).join("\n"));
