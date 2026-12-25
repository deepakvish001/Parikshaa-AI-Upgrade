const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i], b[i] are the two recipes of pair i. Return q step counts.
function treeDistance(q, a, b) {
  const top = 1000000;
  const spf = new Int32Array(top + 1);
  for (let p = 2; p <= top; p++) {
    if (spf[p]) continue;
    for (let m = p; m <= top; m += p) {
      if (!spf[m]) spf[m] = p;
    }
  }
  const factors = (x) => {
    const out = [];
    for (; x > 1; x /= spf[x]) out.push(spf[x]);
    return out;
  };
  const answers = [];
  for (let i = 0; i < q; i++) {
    const first = factors(a[i]);
    const second = factors(b[i]);
    const n = first.length, m = second.length;
    let same = 0;
    while (same < n && same < m && first[n - 1 - same] === second[m - 1 - same]) same++;
    answers.push(n + m - 2 * same);
  }
  return answers;
}

const q = data[0];
const a = [];
const b = [];
for (let i = 0; i < q; i++) {
  a.push(data[1 + 2 * i]);
  b.push(data[2 + 2 * i]);
}
console.log(treeDistance(q, a, b).join("\n"));
