const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestGroups(n, lot) {
  let top = 0;
  for (const x of lot) top = Math.max(top, x);
  const cnt = new Int32Array(top + 1);
  const below = new Int32Array(top + 1);
  for (const x of lot) cnt[x]++;
  let answer = 0;
  for (let v = 1; v <= top; v++) {
    if (cnt[v] === 0) continue;
    const chain = below[v] + cnt[v];
    if (chain > answer) answer = chain;
    for (let m = 2 * v; m <= top; m += v) if (below[m] < chain) below[m] = chain;
  }
  return answer;
}

const n = data[0];
console.log(fewestGroups(n, data.slice(1, n + 1)));
