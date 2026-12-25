const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0..n-1] are the periods. Return [chain number from 1, T / T'].
function dropOne(n, a) {
  let top = 1;
  for (const x of a) top = Math.max(top, x);
  const spf = new Int32Array(top + 1);
  for (let p = 2; p <= top; p++) {
    if (spf[p]) continue;
    for (let m = p; m <= top; m += p) {
      if (!spf[m]) spf[m] = p;
    }
  }
  const first = new Int32Array(top + 1).fill(1);
  const second = new Int32Array(top + 1).fill(1);
  const powers = (x, visit) => {
    while (x > 1) {
      const p = spf[x];
      let q = 1;
      while (x % p === 0) {
        x /= p;
        q *= p;
      }
      visit(p, q);
    }
  };
  for (const x of a) {
    powers(x, (p, q) => {
      if (q >= first[p]) {
        second[p] = first[p];
        first[p] = q;
      } else if (q > second[p]) {
        second[p] = q;
      }
    });
  }
  let best = 0, pick = 0;
  for (let i = 0; i < n; i++) {
    let gain = 1;
    powers(a[i], (p, q) => {
      if (q === first[p]) gain *= q / second[p];
    });
    if (gain > best) {
      best = gain;
      pick = i + 1;
    }
  }
  return [pick, best];
}

console.log(dropOne(data[0], data.slice(1)).join(" "));
