const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p and c are 1-indexed. Return the nights modulo 1000000007.
function sameLook(n, p, c) {
  const small = new Int32Array(n + 1);
  const best = new Int32Array(n + 1).fill(1);
  for (let d = 2; d <= n; d++)
    if (!small[d])
      for (let m = d; m <= n; m += d) if (!small[m]) small[m] = d;
  const seen = new Uint8Array(n + 1);
  for (let start = 1; start <= n; start++) {
    if (seen[start]) continue;
    const word = [];
    for (let at = start; !seen[at]; at = p[at]) {
      seen[at] = 1;
      word.push(c[at]);
    }
    const len = word.length;
    const fail = new Int32Array(len);
    let k = 0;
    for (let i = 1; i < len; i++) {
      while (k && word[i] !== word[k]) k = fail[k - 1];
      if (word[i] === word[k]) k++;
      fail[i] = k;
    }
    let period = len - fail[len - 1];
    if (len % period) period = len;
    while (period > 1) {
      const q = small[period];
      let power = 1;
      while (period % q === 0) {
        period /= q;
        power *= q;
      }
      best[q] = Math.max(best[q], power);
    }
  }
  const MOD = 1000000007n;
  let answer = 1n;
  for (const value of best) if (value > 1) answer = (answer * BigInt(value)) % MOD;
  return answer.toString();
}

const n = data[0];
console.log(sameLook(n, [0, ...data.slice(1, n + 1)], [0, ...data.slice(n + 1, 2 * n + 1)]));
