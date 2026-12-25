const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest AND of the k batch XORs.
function bestSeal(n, k, a) {
  const prefix = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ a[i];
  let best = 0;
  for (let bit = 29; bit >= 0; bit--) {
    const want = best | (1 << bit);
    if ((prefix[n] & want) !== (k % 2 ? want : 0)) continue;
    let need = want;
    let cuts = 0;
    for (let i = 1; i < n; i++)
      if (cuts < k - 1 && (prefix[i] & want) === need) {
        cuts++;
        need ^= want;
      }
    if (cuts === k - 1) best = want;
  }
  return best;
}

console.log(String(bestSeal(data[0], data[1], data.slice(2))));
