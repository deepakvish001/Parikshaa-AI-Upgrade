const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest number of diyas in a ladder.
function longestLadder(n, a) {
  let top = 0;
  for (const v of a) top = Math.max(top, v);
  const spf = new Int32Array(top + 1);
  for (let p = 2; p * p <= top; p++) {
    if (spf[p]) continue;
    for (let m = p * p; m <= top; m += p) if (!spf[m]) spf[m] = p;
  }
  const here = new Uint8Array(top + 1);
  for (const x of a) here[x] = 1;
  const plain = new Int32Array(top + 1);
  const skip = new Int32Array(top + 1);
  let best = 0;
  for (let x = 1; x <= top; x++) {
    if (!here[x]) continue;
    const primes = [];
    for (let rest = x; rest > 1; ) {
      const p = spf[rest] || rest;
      primes.push(p);
      while (rest % p === 0) rest /= p;
    }
    let one = 1;
    let two = 1;
    for (let i = 0; i < primes.length; i++) {
      const y = x / primes[i];
      if (plain[y] >= one) one = plain[y] + 1;
      if (skip[y] >= two) two = skip[y] + 1;
      for (let j = i; j < primes.length; j++) {
        const q = primes[j];
        if (y % q === 0 && plain[y / q] >= two) two = plain[y / q] + 1;
      }
    }
    plain[x] = one;
    skip[x] = Math.max(one, two);
    best = Math.max(best, skip[x]);
  }
  return best;
}

const n = data[0];
console.log(longestLadder(n, data.slice(1, n + 1)));
