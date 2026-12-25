const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is given for i = 1..n. Return one answer for each k in ks.
function swapsNeeded(n, p, ks) {
  const done = new Uint8Array(n + 1);
  const countOf = new Int32Array(n + 1);
  for (let start = 1; start <= n; start++) {
    if (done[start]) continue;
    let length = 0;
    for (let at = start; !done[at]; at = p[at]) {
      done[at] = 1;
      length++;
    }
    countOf[length]++;
  }
  const lengths = [];
  for (let x = 1; x <= n; x++) if (countOf[x]) lengths.push(x);
  return ks.map((k) => {
    let rings = 0;
    for (const x of lengths) {
      let a = x;
      let b = k % x;
      while (b !== 0) {
        const t = a % b;
        a = b;
        b = t;
      }
      rings += countOf[x] * a;
    }
    return n - rings;
  });
}

const n = data[0];
console.log(swapsNeeded(n, [0, ...data.slice(2, n + 2)], data.slice(n + 2)).join(" "));
